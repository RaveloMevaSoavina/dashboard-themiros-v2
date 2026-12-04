-- ---------------------------------------------------------------------------
-- Équipe : gestion des collaborateurs par l'administrateur d'une organisation
--
-- Mêmes règles que le backoffice, limitées à l'organisation de l'appelant :
--   - changer le rôle d'un membre (admin, decideur, pmu, analyste) : le
--     persona suit, et son rôle dans les espaces de l'organisation devient
--     admin pour un administrateur, member sinon ;
--   - bloquer / débloquer : archived_at ici, bannissement côté Supabase Auth
--     par l'API (c'est lui qui empêche la connexion) ; rien n'est effacé ;
--   - supprimer : seulement un compte qui n'a produit aucune donnée (sinon
--     PROFILE_HAS_RECORDS : on le bloque) ; l'API supprime le compte GoTrue ;
--   - invitations en attente : lecture (renvoi par l'API) et annulation.
-- Jamais sur soi-même : l'appelant reste administrateur, l'organisation n'est
-- donc jamais sans administrateur.
--
-- Erreurs métier en 22023 (et non 42501) : PostgREST répondrait 403 et l'API
-- perdrait le code.
-- ---------------------------------------------------------------------------

-- Organisation administrée par l'appelant, ou erreur.
create or replace function public.assert_organization_admin()
returns uuid
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  caller_organization_id uuid;
begin
  select p.organization_id into caller_organization_id
  from public.profiles p
  where p.id = auth.uid()
    and p.role = 'admin'
    and p.organization_id is not null
    and p.archived_at is null;

  if caller_organization_id is null then
    raise exception 'ORGANIZATION_ADMIN_REQUIRED' using errcode = '42501';
  end if;

  return caller_organization_id;
end;
$$;

revoke execute on function public.assert_organization_admin() from public, anon, authenticated;

-- Membre de l'organisation de l'appelant, autre que lui-même.
create or replace function public.assert_organization_member_target(p_profile_id uuid)
returns uuid
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  caller_organization_id uuid := public.assert_organization_admin();
begin
  if p_profile_id = auth.uid() then
    raise exception 'CANNOT_MANAGE_SELF' using errcode = '22023';
  end if;

  if not exists (
    select 1 from public.profiles
    where id = p_profile_id and organization_id = caller_organization_id
  ) then
    raise exception 'MEMBER_NOT_FOUND' using errcode = 'P0002';
  end if;

  return caller_organization_id;
end;
$$;

revoke execute on function public.assert_organization_member_target(uuid)
  from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- Lecture : membres et invitations en attente
-- ---------------------------------------------------------------------------
create or replace function public.organization_list_team()
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  caller_organization_id uuid := public.assert_organization_admin();
begin
  return jsonb_build_object(
    'members', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', p.id,
        'email', u.email,
        'full_name', p.full_name,
        'role', p.role,
        'is_self', p.id = auth.uid(),
        'last_sign_in_at', u.last_sign_in_at,
        'archived_at', p.archived_at,
        'workspace_count', (
          select count(*)
          from public.workspace_members wm
          join public.workspaces w on w.id = wm.workspace_id
          where wm.profile_id = p.id and w.organization_id = caller_organization_id
        ),
        'created_at', p.created_at
      ) order by p.archived_at nulls first, coalesce(nullif(p.full_name, ''), u.email))
      from public.profiles p
      join auth.users u on u.id = p.id
      where p.organization_id = caller_organization_id
    ), '[]'::jsonb),
    'invitations', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', i.id,
        'email', i.email,
        'full_name', i.full_name,
        'role', i.role,
        'status', public.invitation_status(i),
        'invited_by_name', inviter.full_name,
        'sent_count', i.sent_count,
        'last_sent_at', i.last_sent_at,
        'expires_at', i.expires_at,
        'created_at', i.created_at
      ) order by i.created_at desc)
      from public.organization_invitations i
      left join public.profiles inviter on inviter.id = i.invited_by
      where i.organization_id = caller_organization_id
        and i.revoked_at is null
        and i.accepted_at is null
    ), '[]'::jsonb)
  );
end;
$$;

-- ---------------------------------------------------------------------------
-- Rôle
-- ---------------------------------------------------------------------------
create or replace function public.organization_set_member_role(
  p_profile_id uuid,
  p_role text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  caller_organization_id uuid := public.assert_organization_member_target(p_profile_id);
begin
  if p_role is null or p_role not in ('admin', 'decideur', 'pmu', 'analyste') then
    raise exception 'INVITATION_ROLE_INVALID' using errcode = '22023';
  end if;

  update public.profiles set role = p_role where id = p_profile_id;

  update public.workspace_members wm
  set role = public.workspace_role_for_profile_role(p_role)
  from public.workspaces w
  where w.id = wm.workspace_id
    and w.organization_id = caller_organization_id
    and wm.profile_id = p_profile_id;

  -- Les espaces créés ensuite (add_all_workspaces_members) suivent le
  -- nouveau rôle.
  update public.organization_invitations
  set role = p_role,
      workspace_role = public.workspace_role_for_profile_role(p_role)
  where user_id = p_profile_id
    and organization_id = caller_organization_id
    and accepted_at is not null;
end;
$$;

-- ---------------------------------------------------------------------------
-- Blocage (l'API bannit ensuite le compte côté Supabase Auth)
-- ---------------------------------------------------------------------------
create or replace function public.organization_block_member(p_profile_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  perform public.assert_organization_member_target(p_profile_id);

  update public.profiles
  set archived_at = coalesce(archived_at, now()),
      archived_by = case when archived_at is null then auth.uid() else archived_by end
  where id = p_profile_id;
end;
$$;

create or replace function public.organization_unblock_member(p_profile_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  perform public.assert_organization_member_target(p_profile_id);

  update public.profiles
  set archived_at = null, archived_by = null
  where id = p_profile_id;
end;
$$;

-- ---------------------------------------------------------------------------
-- Suppression : mêmes contrôles que backoffice_prepare_profile_deletion
-- (aucune donnée dont le compte est l'auteur), puis l'API supprime le
-- compte ; profil et appartenances suivent en cascade.
-- ---------------------------------------------------------------------------
create or replace function public.organization_prepare_member_deletion(p_profile_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  caller_organization_id uuid := public.assert_organization_member_target(p_profile_id);
  account_email text;
  reference record;
  referenced boolean;
  blockers text[] := '{}';
begin
  select lower(email) into account_email from auth.users where id = p_profile_id;

  for reference in
    select c.conrelid::regclass as source_table, a.attname as source_column
    from pg_constraint c
    join pg_class t on t.oid = c.conrelid
    join pg_namespace n on n.oid = t.relnamespace
    join pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
    where c.contype = 'f'
      and c.confrelid in ('auth.users'::regclass, 'public.profiles'::regclass)
      and c.confdeltype in ('a', 'r')
      and cardinality(c.conkey) = 1
      and n.nspname = 'public'
  loop
    execute format(
      'select exists (select 1 from %s where %I = $1)',
      reference.source_table, reference.source_column
    )
    into referenced
    using p_profile_id;

    if referenced then
      blockers := blockers || reference.source_table::text;
    end if;
  end loop;

  if cardinality(blockers) > 0 then
    raise exception 'PROFILE_HAS_RECORDS'
      using errcode = '22023',
            detail = array_to_string(array(select distinct unnest(blockers) order by 1), ', ');
  end if;

  delete from public.organization_invitations
  where organization_id = caller_organization_id
    and (user_id = p_profile_id or email = account_email);
end;
$$;

-- ---------------------------------------------------------------------------
-- Invitations de l'organisation
-- ---------------------------------------------------------------------------
create or replace function public.organization_get_invitation(p_invitation_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  caller_organization_id uuid := public.assert_organization_admin();
  result jsonb;
begin
  select jsonb_build_object('id', i.id, 'email', i.email, 'status', public.invitation_status(i))
  into result
  from public.organization_invitations i
  where i.id = p_invitation_id
    and i.organization_id = caller_organization_id;

  if result is null then
    raise exception 'INVITATION_NOT_FOUND' using errcode = 'P0002';
  end if;

  return result;
end;
$$;

create or replace function public.organization_revoke_invitation(p_invitation_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  caller_organization_id uuid := public.assert_organization_admin();
begin
  update public.organization_invitations
  set revoked_at = now(),
      token_hash = null
  where id = p_invitation_id
    and organization_id = caller_organization_id
    and revoked_at is null
    and accepted_at is null;

  if not found then
    raise exception 'INVITATION_NOT_FOUND' using errcode = 'P0002';
  end if;
end;
$$;

revoke execute on function public.organization_list_team() from public, anon;
revoke execute on function public.organization_set_member_role(uuid, text) from public, anon;
revoke execute on function public.organization_block_member(uuid) from public, anon;
revoke execute on function public.organization_unblock_member(uuid) from public, anon;
revoke execute on function public.organization_prepare_member_deletion(uuid) from public, anon;
revoke execute on function public.organization_get_invitation(uuid) from public, anon;
revoke execute on function public.organization_revoke_invitation(uuid) from public, anon;
grant execute on function public.organization_list_team() to authenticated;
grant execute on function public.organization_set_member_role(uuid, text) to authenticated;
grant execute on function public.organization_block_member(uuid) to authenticated;
grant execute on function public.organization_unblock_member(uuid) to authenticated;
grant execute on function public.organization_prepare_member_deletion(uuid) to authenticated;
grant execute on function public.organization_get_invitation(uuid) to authenticated;
grant execute on function public.organization_revoke_invitation(uuid) to authenticated;
