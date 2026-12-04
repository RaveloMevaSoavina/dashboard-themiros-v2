-- ---------------------------------------------------------------------------
-- Invitations envoyées par Resend, compte créé à l'acceptation
--
-- Avant : GoTrue /invite créait le compte et envoyait l'e-mail (SMTP de
-- Supabase), puis backoffice_apply_invitation rattachait aussitôt le compte
-- à l'organisation et aux espaces, avant toute réponse de l'invité.
--
-- Désormais :
--   1. l'invitation est enregistrée (backoffice_create_invitation ou
--      organization_create_invitation) ; rien d'autre n'existe ;
--   2. l'API tire un jeton, en garde l'empreinte SHA-256 ici
--      (invitation_prepare_delivery) et envoie le lien par Resend ;
--   3. l'invité ouvre le lien ({dashboard}/invitation?token=...) :
--      invitation_preview dit à l'API ce qu'il faut lui demander ;
--   4. à l'acceptation, l'API crée le compte (ou s'appuie sur le compte
--      connecté), puis invitation_accept écrit tout : profil, organisation,
--      rôle, espaces.
-- Le jeton en clair ne quitte jamais l'API et l'e-mail : la base n'en garde
-- que l'empreinte.
--
-- backoffice_apply_invitation n'est plus appelée ; elle reste en place pour
-- les invitations envoyées avant cette migration.
-- ---------------------------------------------------------------------------

alter table public.organization_invitations
  add column if not exists token_hash text,
  add column if not exists expires_at timestamptz,
  add column if not exists accepted_at timestamptz;

create unique index if not exists organization_invitations_token_hash
  on public.organization_invitations (token_hash)
  where token_hash is not null;

comment on column public.organization_invitations.token_hash is
  'Empreinte SHA-256 (hex) du jeton du dernier lien envoyé ; le jeton lui-même n''est pas stocké.';
comment on column public.organization_invitations.accepted_at is
  'Acceptation par l''invité : le compte est rattaché à cette date.';

-- Invitations de l'ancien circuit déjà utilisées : acceptées à la première
-- connexion.
update public.organization_invitations i
set accepted_at = u.last_sign_in_at
from auth.users u
where u.id = i.user_id
  and i.accepted_at is null
  and u.last_sign_in_at is not null;

-- Statut commun à toutes les lectures.
create or replace function public.invitation_status(
  p_invitation public.organization_invitations
)
returns text
language sql
stable
set search_path = public
as $$
  select case
    when p_invitation.revoked_at is not null then 'revoked'
    when p_invitation.accepted_at is not null then 'accepted'
    when p_invitation.expires_at is not null and p_invitation.expires_at < now() then 'expired'
    else 'pending'
  end;
$$;

revoke execute on function public.invitation_status(public.organization_invitations)
  from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- Envoi (clé serveur) : nouveau jeton à chaque envoi, l'ancien lien cesse de
-- fonctionner. Renvoie de quoi rédiger l'e-mail.
-- ---------------------------------------------------------------------------
create or replace function public.invitation_prepare_delivery(
  p_invitation_id uuid,
  p_token_hash text,
  p_expires_at timestamptz
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  invitation public.organization_invitations%rowtype;
  result jsonb;
begin
  if coalesce(auth.role(), '') <> 'service_role' then
    raise exception 'SERVICE_ROLE_REQUIRED' using errcode = '42501';
  end if;

  if p_token_hash is null or p_token_hash !~ '^[0-9a-f]{64}$' then
    raise exception 'INVITATION_TOKEN_INVALID' using errcode = '22023';
  end if;

  select * into invitation
  from public.organization_invitations
  where id = p_invitation_id
  for update;

  if not found or invitation.revoked_at is not null then
    raise exception 'INVITATION_NOT_FOUND' using errcode = 'P0002';
  end if;

  if invitation.accepted_at is not null then
    raise exception 'INVITATION_ALREADY_ACCEPTED' using errcode = '22023';
  end if;

  update public.organization_invitations
  set token_hash = p_token_hash,
      expires_at = p_expires_at
  where id = p_invitation_id;

  select jsonb_build_object(
    'email', invitation.email,
    'full_name', invitation.full_name,
    'role', invitation.role,
    'organization_name', o.name,
    'inviter_name', inviter.full_name,
    'lang', coalesce(inviter.lang, 'fr')
  )
  into result
  from public.organizations o
  left join public.profiles inviter on inviter.id = invitation.invited_by
  where o.id = invitation.organization_id;

  return result;
end;
$$;

-- Clé serveur, une fois l'e-mail accepté par Resend.
create or replace function public.invitation_mark_sent(p_invitation_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if coalesce(auth.role(), '') <> 'service_role' then
    raise exception 'SERVICE_ROLE_REQUIRED' using errcode = '42501';
  end if;

  update public.organization_invitations
  set sent_count = sent_count + 1,
      last_sent_at = now()
  where id = p_invitation_id;
end;
$$;

-- ---------------------------------------------------------------------------
-- Lecture par le jeton (clé serveur) : la page d'acceptation est publique,
-- l'API ne renvoie au navigateur que ce qu'il faut pour l'afficher.
-- ---------------------------------------------------------------------------
create or replace function public.invitation_preview(p_token_hash text)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  invitation public.organization_invitations%rowtype;
  existing_user auth.users%rowtype;
  existing_organization_id uuid;
  result jsonb;
begin
  if coalesce(auth.role(), '') <> 'service_role' then
    raise exception 'SERVICE_ROLE_REQUIRED' using errcode = '42501';
  end if;

  select * into invitation
  from public.organization_invitations
  where token_hash = p_token_hash;

  if not found then
    raise exception 'INVITATION_NOT_FOUND' using errcode = 'P0002';
  end if;

  select * into existing_user from auth.users where lower(email) = invitation.email;

  if existing_user.id is not null then
    select organization_id into existing_organization_id
    from public.profiles where id = existing_user.id;
  end if;

  select jsonb_build_object(
    'id', invitation.id,
    'email', invitation.email,
    'full_name', invitation.full_name,
    'role', invitation.role,
    'organization_name', o.name,
    'inviter_name', inviter.full_name,
    'status', public.invitation_status(invitation),
    'expires_at', invitation.expires_at,
    'account', case
      when existing_user.id is null then 'none'
      when existing_user.email_confirmed_at is null then 'unconfirmed'
      else 'confirmed'
    end,
    'user_id', existing_user.id,
    'other_organization', existing_organization_id is not null
      and existing_organization_id <> invitation.organization_id
  )
  into result
  from public.organizations o
  left join public.profiles inviter on inviter.id = invitation.invited_by
  where o.id = invitation.organization_id;

  return result;
end;
$$;

-- ---------------------------------------------------------------------------
-- Acceptation (clé serveur), après création ou connexion du compte : c'est
-- ici, et seulement ici, que le compte entre dans l'organisation.
-- ---------------------------------------------------------------------------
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
      role = invitation.role,
      full_name = coalesce(nullif(btrim(full_name), ''), invitation.full_name)
  where id = p_user_id
    and (organization_id is null or organization_id = invitation.organization_id);

  if not found then
    raise exception 'USER_IN_OTHER_ORGANIZATION' using errcode = '23505';
  end if;

  insert into public.workspace_members (workspace_id, profile_id, role)
  select w.id, p_user_id, invitation.workspace_role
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

revoke execute on function public.invitation_prepare_delivery(uuid, text, timestamptz)
  from public, anon, authenticated;
revoke execute on function public.invitation_mark_sent(uuid)
  from public, anon, authenticated;
revoke execute on function public.invitation_preview(text)
  from public, anon, authenticated;
revoke execute on function public.invitation_accept(text, uuid)
  from public, anon, authenticated;
grant execute on function public.invitation_prepare_delivery(uuid, text, timestamptz)
  to service_role;
grant execute on function public.invitation_mark_sent(uuid) to service_role;
grant execute on function public.invitation_preview(text) to service_role;
grant execute on function public.invitation_accept(text, uuid) to service_role;

-- ---------------------------------------------------------------------------
-- Invitation par l'administrateur de l'organisation : une invitation expirée
-- (lien jamais utilisé) ne bloque plus l'adresse, elle est remplacée.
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

-- ---------------------------------------------------------------------------
-- Backoffice : le statut vient de accepted_at (et non plus de la première
-- connexion) ; une invitation « tous les espaces » liste ceux de
-- l'organisation. Une invitation expirée se lit « en attente » : le renvoi
-- lui donne un nouveau lien.
-- ---------------------------------------------------------------------------
create or replace function public.backoffice_list_invitations(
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
      'id', i.id,
      'organization_id', i.organization_id,
      'organization_name', o.name,
      'email', i.email,
      'full_name', i.full_name,
      'role', i.role,
      'workspace_role', i.workspace_role,
      'all_workspaces', i.all_workspaces,
      'workspaces', coalesce((
        select jsonb_agg(jsonb_build_object('id', w.id, 'name', w.name) order by w.name)
        from public.workspaces w
        where w.organization_id = i.organization_id
          and (i.all_workspaces or w.id = any (i.workspace_ids))
      ), '[]'::jsonb),
      'status', case
        when i.revoked_at is not null then 'revoked'
        when i.accepted_at is not null then 'accepted'
        else 'pending'
      end,
      'invited_by_name', inviter.full_name,
      'sent_count', i.sent_count,
      'last_sent_at', i.last_sent_at,
      'expires_at', i.expires_at,
      'accepted_at', i.accepted_at,
      'revoked_at', i.revoked_at,
      'created_at', i.created_at
    ) order by i.created_at desc)
    from public.organization_invitations i
    join public.organizations o on o.id = i.organization_id
    left join public.profiles inviter on inviter.id = i.invited_by
    where p_organization_id is null or i.organization_id = p_organization_id
  ), '[]'::jsonb);
end;
$$;

create or replace function public.backoffice_get_invitation(p_invitation_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  result jsonb;
begin
  perform public.assert_platform_admin();

  select jsonb_build_object(
    'id', i.id,
    'email', i.email,
    'full_name', i.full_name,
    'user_id', i.user_id,
    'user_created', i.user_created,
    'status', case
      when i.revoked_at is not null then 'revoked'
      when i.accepted_at is not null then 'accepted'
      else 'pending'
    end
  )
  into result
  from public.organization_invitations i
  where i.id = p_invitation_id;

  if result is null then
    raise exception 'INVITATION_NOT_FOUND' using errcode = 'P0002';
  end if;

  return result;
end;
$$;

-- Révocation : une invitation acceptée ne se révoque pas (on archive le
-- compte). Avant acceptation, il n'existe plus de compte à défaire, sauf
-- pour une invitation de l'ancien circuit.
create or replace function public.backoffice_revoke_invitation(p_invitation_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  invitation public.organization_invitations%rowtype;
begin
  perform public.assert_platform_admin();

  select * into invitation
  from public.organization_invitations
  where id = p_invitation_id
  for update;

  if not found or invitation.revoked_at is not null then
    raise exception 'INVITATION_NOT_FOUND' using errcode = 'P0002';
  end if;

  if invitation.accepted_at is not null then
    raise exception 'INVITATION_ALREADY_ACCEPTED' using errcode = '22023';
  end if;

  if invitation.user_id is not null then
    delete from public.workspace_members wm
    using public.workspaces w
    where wm.profile_id = invitation.user_id
      and w.id = wm.workspace_id
      and w.organization_id = invitation.organization_id
      and (invitation.all_workspaces or w.id = any (invitation.workspace_ids));

    update public.profiles
    set organization_id = null, role = null, current_workspace_id = null
    where id = invitation.user_id
      and organization_id = invitation.organization_id;
  end if;

  update public.organization_invitations
  set revoked_at = now(),
      token_hash = null
  where id = p_invitation_id;

  return jsonb_build_object(
    'user_id', invitation.user_id,
    'delete_user', invitation.user_created and invitation.user_id is not null
  );
end;
$$;
