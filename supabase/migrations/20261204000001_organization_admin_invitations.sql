-- ---------------------------------------------------------------------------
-- Invitations envoyées par l'administrateur d'une organisation
--
-- Jusqu'ici seul le backoffice (administrateur de la plateforme) invitait,
-- espace par espace. L'administrateur d'une organisation (profiles.role =
-- 'admin') invite désormais lui-même un collaborateur depuis le dashboard,
-- avec un rôle (admin, decideur, pmu, analyste) :
--   - l'invitation vaut pour tous les espaces de l'organisation, présents et
--     à venir (all_workspaces) ;
--   - le rôle du compte fixe le persona, donc l'affichage (navigation,
--     profondeur de détail, plan d'action) ; il ne donne aucun droit
--     d'écriture supplémentaire, sauf pour admin ;
--   - rôle dans l'espace : admin pour un administrateur, member sinon.
--
-- L'envoi de l'e-mail et le rattachement restent ceux du backoffice : l'API
-- appelle GoTrue /invite puis backoffice_apply_invitation.
-- ---------------------------------------------------------------------------

alter table public.organization_invitations
  add column if not exists all_workspaces boolean not null default false;

comment on column public.organization_invitations.all_workspaces is
  'Invitation valable pour tous les espaces de l''organisation, y compris ceux créés après.';

-- Rôle d'espace qui découle du rôle du compte, pour une invitation
-- « tous les espaces ».
create or replace function public.workspace_role_for_profile_role(p_role text)
returns text
language sql
immutable
as $$
  select case when p_role = 'admin' then 'admin' else 'member' end;
$$;

-- ---------------------------------------------------------------------------
-- Création par l'administrateur de l'organisation
--
-- Même contrat de retour que backoffice_create_invitation : l'API en déduit
-- s'il faut envoyer un lien ou rattacher directement le compte.
-- ---------------------------------------------------------------------------
create or replace function public.organization_create_invitation(
  p_email text,
  p_full_name text,
  p_role text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  normalized_email text := lower(btrim(p_email));
  caller_organization_id uuid;
  existing_user auth.users%rowtype;
  existing_organization_id uuid;
  created_id uuid;
begin
  select p.organization_id into caller_organization_id
  from public.profiles p
  where p.id = auth.uid()
    and p.role = 'admin'
    and p.organization_id is not null;

  if caller_organization_id is null then
    raise exception 'ORGANIZATION_ADMIN_REQUIRED' using errcode = '42501';
  end if;

  if p_role is null or p_role not in ('admin', 'decideur', 'pmu', 'analyste') then
    raise exception 'INVITATION_ROLE_INVALID' using errcode = '22023';
  end if;

  select * into existing_user from auth.users where lower(email) = normalized_email;

  if found then
    select organization_id into existing_organization_id
    from public.profiles where id = existing_user.id;

    if existing_organization_id = caller_organization_id then
      raise exception 'USER_ALREADY_IN_ORGANIZATION' using errcode = '23505';
    end if;

    if existing_organization_id is not null then
      raise exception 'USER_IN_OTHER_ORGANIZATION' using errcode = '23505';
    end if;
  end if;

  if exists (
    select 1 from public.organization_invitations
    where organization_id = caller_organization_id
      and email = normalized_email
      and revoked_at is null
  ) then
    raise exception 'INVITATION_ALREADY_EXISTS' using errcode = '23505';
  end if;

  insert into public.organization_invitations (
    organization_id, email, full_name, role,
    workspace_ids, workspace_role, all_workspaces, invited_by
  )
  values (
    caller_organization_id, normalized_email, nullif(btrim(p_full_name), ''), p_role,
    '{}', public.workspace_role_for_profile_role(p_role), true, auth.uid()
  )
  returning id into created_id;

  return jsonb_build_object(
    'id', created_id,
    'email', normalized_email,
    'full_name', nullif(btrim(p_full_name), ''),
    'existing_user', existing_user.id is not null,
    'confirmed', existing_user.email_confirmed_at is not null
  );
end;
$$;

revoke execute on function public.organization_create_invitation(text, text, text)
  from public, anon;
grant execute on function public.organization_create_invitation(text, text, text)
  to authenticated;

-- ---------------------------------------------------------------------------
-- Rattachement : une invitation « tous les espaces » ouvre chaque espace de
-- l'organisation au moment où elle s'applique (et non à sa création : un
-- espace créé entre l'envoi et l'acceptation est inclus).
-- ---------------------------------------------------------------------------
create or replace function public.backoffice_apply_invitation(
  p_invitation_id uuid,
  p_email_sent boolean,
  p_user_created boolean
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  invitation public.organization_invitations%rowtype;
  invited_user_id uuid;
begin
  if coalesce(auth.role(), '') <> 'service_role' then
    raise exception 'SERVICE_ROLE_REQUIRED' using errcode = '42501';
  end if;

  select * into invitation
  from public.organization_invitations
  where id = p_invitation_id
  for update;

  if not found or invitation.revoked_at is not null then
    raise exception 'INVITATION_NOT_FOUND' using errcode = 'P0002';
  end if;

  select id into invited_user_id from auth.users where lower(email) = invitation.email;

  if invited_user_id is null then
    raise exception 'INVITED_USER_NOT_FOUND' using errcode = 'P0002';
  end if;

  insert into public.profiles (id, full_name)
  values (invited_user_id, invitation.full_name)
  on conflict (id) do nothing;

  update public.profiles
  set organization_id = invitation.organization_id,
      role = invitation.role,
      full_name = coalesce(nullif(btrim(full_name), ''), invitation.full_name)
  where id = invited_user_id
    and (organization_id is null or organization_id = invitation.organization_id);

  if not found then
    raise exception 'USER_IN_OTHER_ORGANIZATION' using errcode = '23505';
  end if;

  insert into public.workspace_members (workspace_id, profile_id, role)
  select w.id, invited_user_id, invitation.workspace_role
  from public.workspaces w
  where w.organization_id = invitation.organization_id
    and (invitation.all_workspaces or w.id = any (invitation.workspace_ids))
  on conflict (workspace_id, profile_id) do nothing;

  update public.organization_invitations
  set user_id = invited_user_id,
      user_created = user_created or p_user_created,
      sent_count = sent_count + case when p_email_sent then 1 else 0 end,
      last_sent_at = case when p_email_sent then now() else last_sent_at end
  where id = p_invitation_id;

  return invited_user_id;
end;
$$;

-- ---------------------------------------------------------------------------
-- Espace créé après l'invitation : les comptes invités sur « tous les
-- espaces » (invitation non révoquée, compte toujours dans l'organisation)
-- y sont ajoutés. Le créateur est exclu : l'écran de création l'ajoute
-- lui-même comme admin.
-- ---------------------------------------------------------------------------
create or replace function public.add_all_workspaces_members()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.workspace_members (workspace_id, profile_id, role)
  select distinct on (p.id) new.id, p.id, i.workspace_role
  from public.organization_invitations i
  join public.profiles p
    on p.id = i.user_id
   and p.organization_id = new.organization_id
  where i.organization_id = new.organization_id
    and i.all_workspaces
    and i.revoked_at is null
    and p.id is distinct from new.created_by
  order by p.id, i.created_at desc
  on conflict (workspace_id, profile_id) do nothing;
  return new;
end;
$$;

revoke execute on function public.add_all_workspaces_members() from public, anon, authenticated;

drop trigger if exists add_all_workspaces_members on public.workspaces;
create trigger add_all_workspaces_members
  after insert on public.workspaces
  for each row execute function public.add_all_workspaces_members();
