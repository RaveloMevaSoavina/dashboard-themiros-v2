-- ---------------------------------------------------------------------------
-- Inscription par l'API (POST /api/v1/signup) au lieu de GoTrue /signup
--
-- 20261202000001 créait l'organisation dans handle_new_user à partir des
-- métadonnées du compte, que tout client fixe librement : un appel direct à
-- /auth/v1/signup contournait les contrôles de l'API (anti-robots, domaines
-- jetables). L'organisation se crée désormais par signup_create_organization,
-- réservée à la clé serveur ; handle_new_user ne crée plus que le profil.
--
-- Parcours de l'API :
--   1. GoTrue admin/generate_link (type signup) : compte non confirmé, profil
--      par handle_new_user, jeton de confirmation ;
--   2. signup_create_organization : organisation self_serve + admin ;
--   3. e-mail de confirmation par Resend.
-- Un échec après l'étape 1 annule tout : signup_discard_organization, puis
-- suppression du compte.
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, lang)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data ->> 'full_name',
      new.raw_user_meta_data ->> 'name',
      split_part(new.email, '@', 1)
    ),
    case
      when new.raw_user_meta_data ->> 'lang' in ('fr', 'en')
        then new.raw_user_meta_data ->> 'lang'
      else 'fr'
    end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- Idempotente : une nouvelle inscription d'un compte encore non confirmé
-- (e-mail perdu, renvoyé) retrouve l'organisation créée la première fois.
create or replace function public.signup_create_organization(
  p_user_id uuid,
  p_name text,
  p_type text,
  p_country text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  organization_name text := btrim(p_name);
  organization_type text := nullif(btrim(p_type), '');
  organization_country text := upper(nullif(btrim(p_country), ''));
  profile public.profiles%rowtype;
  user_email text;
  new_organization_id uuid;
begin
  if coalesce(auth.role(), '') <> 'service_role' then
    raise exception 'SERVICE_ROLE_REQUIRED' using errcode = '42501';
  end if;

  if organization_name is null
    or char_length(organization_name) not between 2 and 160 then
    raise exception 'SIGNUP_ORGANIZATION_NAME_INVALID' using errcode = '22023';
  end if;

  if organization_type is not null
    and organization_type not in ('government', 'donor', 'ngo', 'agency', 'regional') then
    raise exception 'SIGNUP_ORGANIZATION_TYPE_INVALID' using errcode = '22023';
  end if;

  if organization_country is not null and organization_country !~ '^[A-Z]{2}$' then
    raise exception 'SIGNUP_ORGANIZATION_COUNTRY_INVALID' using errcode = '22023';
  end if;

  select email into user_email from auth.users where id = p_user_id;

  select * into profile from public.profiles where id = p_user_id for update;

  if not found or user_email is null then
    raise exception 'SIGNUP_USER_NOT_FOUND' using errcode = 'P0002';
  end if;

  if profile.organization_id is not null then
    return profile.organization_id;
  end if;

  insert into public.organizations (name, type, country, billing_email, self_serve)
  values (organization_name, organization_type, organization_country, lower(user_email), true)
  returning id into new_organization_id;

  update public.profiles
  set organization_id = new_organization_id,
      role = 'admin'
  where id = p_user_id;

  return new_organization_id;
end;
$$;

revoke execute on function public.signup_create_organization(uuid, text, text, text)
  from public, anon, authenticated;
grant execute on function public.signup_create_organization(uuid, text, text, text)
  to service_role;

-- Annulation d'une inscription inaboutie (e-mail non parti) : supprime
-- l'organisation tant qu'elle n'a servi à rien (compte non confirmé, aucun
-- espace, aucun autre membre). L'API supprime ensuite le compte.
create or replace function public.signup_discard_organization(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if coalesce(auth.role(), '') <> 'service_role' then
    raise exception 'SERVICE_ROLE_REQUIRED' using errcode = '42501';
  end if;

  delete from public.organizations o
  using public.profiles p, auth.users u
  where p.id = p_user_id
    and u.id = p_user_id
    and u.email_confirmed_at is null
    and o.id = p.organization_id
    and o.self_serve
    and not exists (select 1 from public.workspaces w where w.organization_id = o.id)
    and not exists (
      select 1 from public.profiles other
      where other.organization_id = o.id and other.id <> p_user_id
    );
end;
$$;

revoke execute on function public.signup_discard_organization(uuid)
  from public, anon, authenticated;
grant execute on function public.signup_discard_organization(uuid) to service_role;
