-- ---------------------------------------------------------------------------
-- Rôle superadmin : l'équipe Themiros
--
-- Avant : l'accès au backoffice tenait à une ligne de platform_admins, à
-- côté du rôle du compte. Désormais c'est un rôle du compte,
-- profiles.role = 'superadmin', seule clé du backoffice (is_platform_admin) :
--   - un administrateur d'organisation (admin) n'ouvre pas le backoffice ;
--   - un superadmin n'a pas besoin d'organisation ; s'il en a une, il y a
--     les droits d'un administrateur (persona analyste, comme admin) ;
--   - seuls les superadmins nomment un superadmin, depuis le backoffice ;
--     aucun ne peut se retirer ce rôle ; l'organisation ne peut ni le
--     nommer ni agir sur lui (rôle, blocage, suppression) ;
--   - le rôle ne s'écrit que côté serveur (guard_profile_membership).
--
-- Les comptes de platform_admins deviennent superadmin, puis la table est
-- supprimée : une seule source de vérité.
-- ---------------------------------------------------------------------------

alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add constraint profiles_role_check check (
  role is null or role in ('superadmin', 'admin', 'decideur', 'pmu', 'analyste')
);

update public.profiles p
set role = 'superadmin'
from public.platform_admins pa
where pa.profile_id = p.id;

-- Droits d'administrateur dans l'organisation du compte.
create or replace function public.is_admin_role(p_role text)
returns boolean
language sql
immutable
as $$
  select p_role in ('superadmin', 'admin');
$$;

create or replace function public.workspace_role_for_profile_role(p_role text)
returns text
language sql
immutable
as $$
  select case when public.is_admin_role(p_role) then 'admin' else 'member' end;
$$;

-- ---------------------------------------------------------------------------
-- Backoffice
-- ---------------------------------------------------------------------------
create or replace function public.is_platform_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'superadmin' and p.archived_at is null
  );
$$;

drop function if exists public.backoffice_set_platform_admin(uuid, boolean);
drop table if exists public.platform_admins;

create or replace function public.backoffice_list_profiles(
  p_organization_id uuid default null
)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  perform public.assert_platform_admin();

  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', p.id,
      'email', u.email,
      'full_name', p.full_name,
      'role', p.role,
      'lang', p.lang,
      'organization_id', p.organization_id,
      'organization_name', o.name,
      'is_platform_admin', p.role = 'superadmin',
      'workspace_count', (
        select count(*) from public.workspace_members wm where wm.profile_id = p.id
      ),
      'email_confirmed_at', u.email_confirmed_at,
      'last_sign_in_at', u.last_sign_in_at,
      'archived_at', p.archived_at,
      'archived_by_name', archiver.full_name,
      'created_at', p.created_at
    ) order by coalesce(nullif(p.full_name, ''), u.email))
    from public.profiles p
    join auth.users u on u.id = p.id
    left join public.organizations o on o.id = p.organization_id
    left join public.profiles archiver on archiver.id = p.archived_by
    where p_organization_id is null or p.organization_id = p_organization_id
  ), '[]'::jsonb);
end;
$$;

create or replace function public.backoffice_update_profile(
  p_profile_id uuid,
  p_full_name text,
  p_role text,
  p_organization_id uuid
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  previous_organization_id uuid;
begin
  perform public.assert_platform_admin();

  select organization_id into previous_organization_id
  from public.profiles
  where id = p_profile_id
  for update;

  if not found then
    raise exception 'PROFILE_NOT_FOUND' using errcode = 'P0002';
  end if;

  -- Garde-fou : le backoffice ne peut pas se retrouver sans personne pour
  -- l'ouvrir.
  if p_profile_id = auth.uid() and nullif(p_role, '') is distinct from 'superadmin' then
    raise exception 'CANNOT_REVOKE_SELF' using errcode = '22023';
  end if;

  if previous_organization_id is distinct from p_organization_id then
    delete from public.workspace_members wm
    using public.workspaces w
    where wm.workspace_id = w.id
      and wm.profile_id = p_profile_id
      and w.organization_id is distinct from p_organization_id;
  end if;

  update public.profiles
  set full_name = nullif(btrim(p_full_name), ''),
      role = nullif(p_role, ''),
      organization_id = p_organization_id,
      current_workspace_id = case
        when previous_organization_id is distinct from p_organization_id then null
        else current_workspace_id
      end
  where id = p_profile_id;
end;
$$;

-- ---------------------------------------------------------------------------
-- Organisation : un superadmin y est administrateur
-- ---------------------------------------------------------------------------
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
    and public.is_admin_role(p.role)
    and p.organization_id is not null
    and p.archived_at is null;

  if caller_organization_id is null then
    raise exception 'ORGANIZATION_ADMIN_REQUIRED' using errcode = '42501';
  end if;

  return caller_organization_id;
end;
$$;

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

  -- Comptes de la plateforme : seul le backoffice les gère.
  if exists (select 1 from public.profiles where id = p_profile_id and role = 'superadmin') then
    raise exception 'CANNOT_MANAGE_SUPERADMIN' using errcode = '22023';
  end if;

  return caller_organization_id;
end;
$$;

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
  caller_organization_id := public.assert_organization_admin();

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

  update public.organization_invitations i
  set revoked_at = now()
  where i.organization_id = caller_organization_id
    and i.email = normalized_email
    and i.revoked_at is null
    and public.invitation_status(i) = 'expired';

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

create or replace function public.invitation_accept(
  p_token_hash text,
  p_user_id uuid
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  invitation public.organization_invitations%rowtype;
  user_email text;
begin
  if coalesce(auth.role(), '') <> 'service_role' then
    raise exception 'SERVICE_ROLE_REQUIRED' using errcode = '42501';
  end if;

  select * into invitation
  from public.organization_invitations
  where token_hash = p_token_hash
  for update;

  if not found then
    raise exception 'INVITATION_NOT_FOUND' using errcode = 'P0002';
  end if;

  case public.invitation_status(invitation)
    when 'revoked' then
      raise exception 'INVITATION_REVOKED' using errcode = '22023';
    when 'accepted' then
      raise exception 'INVITATION_ALREADY_ACCEPTED' using errcode = '22023';
    when 'expired' then
      raise exception 'INVITATION_EXPIRED' using errcode = '22023';
    else
      null;
  end case;

  select lower(email) into user_email from auth.users where id = p_user_id;

  if user_email is null then
    raise exception 'INVITED_USER_NOT_FOUND' using errcode = 'P0002';
  end if;

  if user_email <> invitation.email then
    raise exception 'INVITATION_EMAIL_MISMATCH' using errcode = '22023';
  end if;

  insert into public.profiles (id, full_name)
  values (p_user_id, coalesce(invitation.full_name, split_part(user_email, '@', 1)))
  on conflict (id) do nothing;

  update public.profiles
  set organization_id = invitation.organization_id,
      -- Un superadmin garde son rôle : il administre l'organisation qu'il
      -- rejoint.
      role = case when role = 'superadmin' then role else invitation.role end,
      full_name = coalesce(nullif(btrim(full_name), ''), invitation.full_name)
  where id = p_user_id
    and (organization_id is null or organization_id = invitation.organization_id);

  if not found then
    raise exception 'USER_IN_OTHER_ORGANIZATION' using errcode = '23505';
  end if;

  insert into public.workspace_members (workspace_id, profile_id, role)
  select w.id, p_user_id, case
    when exists (select 1 from public.profiles where id = p_user_id and role = 'superadmin')
      then 'admin'
    else invitation.workspace_role
  end
  from public.workspaces w
  where w.organization_id = invitation.organization_id
    and (invitation.all_workspaces or w.id = any (invitation.workspace_ids))
  on conflict (workspace_id, profile_id) do nothing;

  update public.organization_invitations
  set user_id = p_user_id,
      accepted_at = now()
  where id = invitation.id;

  return jsonb_build_object(
    'invitation_id', invitation.id,
    'organization_id', invitation.organization_id
  );
end;
$$;

-- Facturation : même contrôle que l'équipe (assert_organization_admin).

-- ---------------------------------------------------------------------------
-- RLS : mêmes policies qu'à l'origine, admin ou superadmin
-- ---------------------------------------------------------------------------
drop policy if exists organizations_update_admin on public.organizations;
create policy organizations_update_admin on public.organizations
  for update to authenticated
  using (exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.organization_id = organizations.id and public.is_admin_role(p.role)
  ))
  with check (exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.organization_id = organizations.id and public.is_admin_role(p.role)
  ));

drop policy if exists workspaces_insert_admin_or_pmu on public.workspaces;
create policy workspaces_insert_admin_or_pmu on public.workspaces
  for insert to authenticated
  with check (
    organization_id = (select p.organization_id from public.profiles p where p.id = auth.uid())
    and exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('superadmin', 'admin', 'pmu')
    )
  );

drop policy if exists workspaces_update_admin_or_creator on public.workspaces;
create policy workspaces_update_admin_or_creator on public.workspaces
  for update to authenticated
  using (
    created_by = auth.uid()
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.organization_id = workspaces.organization_id and public.is_admin_role(p.role)
    )
  )
  with check (organization_id = (select p.organization_id from public.profiles p where p.id = auth.uid()));

drop policy if exists workspaces_delete_admin_or_creator on public.workspaces;
create policy workspaces_delete_admin_or_creator on public.workspaces
  for delete to authenticated
  using (
    created_by = auth.uid()
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.organization_id = workspaces.organization_id and public.is_admin_role(p.role)
    )
  );

drop policy if exists workspace_members_insert_admin on public.workspace_members;
create policy workspace_members_insert_admin on public.workspace_members
  for insert to authenticated
  with check (exists (
    select 1
    from public.profiles p
    join public.workspaces w on w.id = workspace_members.workspace_id
    where p.id = auth.uid() and p.organization_id = w.organization_id and public.is_admin_role(p.role)
  ));

drop policy if exists workspace_members_update_admin on public.workspace_members;
create policy workspace_members_update_admin on public.workspace_members
  for update to authenticated
  using (exists (
    select 1
    from public.profiles p
    join public.workspaces w on w.id = workspace_members.workspace_id
    where p.id = auth.uid() and p.organization_id = w.organization_id and public.is_admin_role(p.role)
  ))
  with check (exists (
    select 1
    from public.profiles p
    join public.workspaces w on w.id = workspace_members.workspace_id
    where p.id = auth.uid() and p.organization_id = w.organization_id and public.is_admin_role(p.role)
  ));

drop policy if exists workspace_members_delete_admin on public.workspace_members;
create policy workspace_members_delete_admin on public.workspace_members
  for delete to authenticated
  using (exists (
    select 1
    from public.profiles p
    join public.workspaces w on w.id = workspace_members.workspace_id
    where p.id = auth.uid() and p.organization_id = w.organization_id and public.is_admin_role(p.role)
  ));

