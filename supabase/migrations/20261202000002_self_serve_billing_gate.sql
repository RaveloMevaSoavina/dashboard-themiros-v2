-- ---------------------------------------------------------------------------
-- Contrôle de facturation des organisations inscrites en ligne
--
-- Une évaluation = un espace créé pendant la période de l'abonnement
-- (subscription_evaluations_used). Pour une organisation self_serve, la
-- création d'un espace exige donc :
--   - un abonnement en cours : statut active ou trialing, date du jour
--     comprise entre starts_on et ends_on ;
--   - un quota non épuisé (evaluations_included null = illimité).
-- Les espaces existants restent accessibles quoi qu'il arrive : seul l'ajout
-- est bloqué. Les organisations non self_serve (contrats du backoffice,
-- pilotes) ne sont pas concernées.
--
-- Le contrôle vit dans un trigger : l'écran de création n'en est que le
-- reflet (workspace_creation_entitlement), une insertion directe par l'API
-- REST est refusée de la même façon. Le backoffice (fonctions security
-- definer) et la clé serveur passent outre.
--
-- Gardes associées : depuis l'inscription publique, n'importe qui obtient un
-- compte. La policy profiles_update_own laissait chacun réécrire son
-- organization_id et son role (devenir admin, changer d'organisation, ou
-- s'évader du contrôle via une organisation créée à la main). Ces colonnes,
-- et organizations.self_serve, ne s'écrivent plus que côté serveur.
-- ---------------------------------------------------------------------------

-- ---------------------------------------------------------------------------
-- Gardes
-- ---------------------------------------------------------------------------
create or replace function public.guard_profile_membership()
returns trigger
language plpgsql
as $$
begin
  if current_user in ('anon', 'authenticated') then
    if tg_op = 'INSERT' and (new.organization_id is not null or new.role is not null) then
      raise exception 'PROFILE_MEMBERSHIP_READ_ONLY' using errcode = '42501';
    end if;
    if tg_op = 'UPDATE' and (
      new.organization_id is distinct from old.organization_id
      or new.role is distinct from old.role
    ) then
      raise exception 'PROFILE_MEMBERSHIP_READ_ONLY' using errcode = '42501';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists guard_profile_membership on public.profiles;
create trigger guard_profile_membership
  before insert or update on public.profiles
  for each row execute function public.guard_profile_membership();

create or replace function public.guard_organization_self_serve()
returns trigger
language plpgsql
as $$
begin
  if current_user in ('anon', 'authenticated')
    and new.self_serve is distinct from (
      case when tg_op = 'UPDATE' then old.self_serve else false end
    )
  then
    raise exception 'ORGANIZATION_SELF_SERVE_READ_ONLY' using errcode = '42501';
  end if;
  return new;
end;
$$;

drop trigger if exists guard_organization_self_serve on public.organizations;
create trigger guard_organization_self_serve
  before insert or update on public.organizations
  for each row execute function public.guard_organization_self_serve();

-- Aucune page ne crée d'organisation côté client : l'inscription passe par
-- handle_new_user, le backoffice par ses fonctions. Une organisation créée
-- à la main ne pourrait de toute façon plus recevoir de membre.
drop policy if exists organizations_insert_authenticated on public.organizations;

-- ---------------------------------------------------------------------------
-- Droit de création d'un espace
-- ---------------------------------------------------------------------------
create or replace function public.organization_workspace_entitlement(p_organization_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  org public.organizations%rowtype;
  live public.subscriptions%rowtype;
  used bigint;
begin
  select * into org from public.organizations where id = p_organization_id;

  if not found then
    raise exception 'ORGANIZATION_NOT_FOUND' using errcode = 'P0002';
  end if;

  if not org.self_serve then
    return jsonb_build_object('required', false, 'allowed', true, 'reason', null);
  end if;

  select * into live
  from public.subscriptions s
  where s.organization_id = p_organization_id
    and s.status in ('active', 'trialing')
    and current_date between s.starts_on and s.ends_on
  order by s.starts_on desc, s.created_at desc
  limit 1;

  if not found then
    return jsonb_build_object(
      'required', true,
      'allowed', false,
      'reason', case
        when exists (
          select 1 from public.subscriptions s
          where s.organization_id = p_organization_id and s.status = 'past_due'
        ) then 'SUBSCRIPTION_PAST_DUE'
        else 'SUBSCRIPTION_REQUIRED'
      end
    );
  end if;

  used := public.subscription_evaluations_used(live);

  return jsonb_build_object(
    'required', true,
    'allowed', live.evaluations_included is null or used < live.evaluations_included,
    'reason', case
      when live.evaluations_included is not null and used >= live.evaluations_included
        then 'EVALUATION_QUOTA_REACHED'
    end,
    'plan_code', live.plan_code,
    'evaluations_used', used,
    'evaluations_included', live.evaluations_included,
    'ends_on', live.ends_on
  );
end;
$$;

revoke execute on function public.organization_workspace_entitlement(uuid)
  from public, anon, authenticated;

-- Écran de création : tout membre de l'organisation lit son droit (sans
-- prix ni factures ; seuls les admins créent des espaces et souscrivent).
create or replace function public.workspace_creation_entitlement()
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  org_id uuid;
begin
  select p.organization_id into org_id
  from public.profiles p
  where p.id = auth.uid();

  if org_id is null then
    raise exception 'ORGANIZATION_REQUIRED' using errcode = '42501';
  end if;

  return public.organization_workspace_entitlement(org_id);
end;
$$;

revoke execute on function public.workspace_creation_entitlement() from public, anon;
grant execute on function public.workspace_creation_entitlement() to authenticated;

-- Verrou + contrôle : volatile et security definer (le trigger, lui,
-- s'exécute avec les droits de l'appelant pour distinguer un client d'une
-- fonction du backoffice).
create or replace function public.assert_workspace_entitlement(p_organization_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  entitlement jsonb;
begin
  -- Appelée par le trigger avec les droits du client : seulement pour sa
  -- propre organisation (la policy d'insertion l'impose déjà).
  if not exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.organization_id = p_organization_id
  ) then
    raise exception 'WORKSPACE_ORGANIZATION_MISMATCH' using errcode = '42501';
  end if;

  -- Sérialise les créations d'une même organisation : deux insertions
  -- simultanées ne dépassent pas le quota.
  perform 1 from public.organizations where id = p_organization_id for update;

  entitlement := public.organization_workspace_entitlement(p_organization_id);

  if not (entitlement ->> 'allowed')::boolean then
    raise exception '%', entitlement ->> 'reason' using errcode = 'P0001';
  end if;
end;
$$;

revoke execute on function public.assert_workspace_entitlement(uuid)
  from public, anon;
grant execute on function public.assert_workspace_entitlement(uuid)
  to authenticated;

create or replace function public.enforce_workspace_entitlement()
returns trigger
language plpgsql
as $$
begin
  -- Fonctions du backoffice (security definer) et clé serveur : current_user
  -- n'est alors ni anon ni authenticated, hors contrôle.
  if current_user in ('anon', 'authenticated') then
    perform public.assert_workspace_entitlement(new.organization_id);
  end if;
  return new;
end;
$$;

drop trigger if exists enforce_workspace_entitlement on public.workspaces;
create trigger enforce_workspace_entitlement
  before insert on public.workspaces
  for each row execute function public.enforce_workspace_entitlement();
