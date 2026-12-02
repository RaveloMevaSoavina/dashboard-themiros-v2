-- ---------------------------------------------------------------------------
-- Inscription en libre-service : création d'une organisation et de son admin
--
-- La page /signup appelle supabase.auth.signUp avec, dans les métadonnées,
-- un objet « organization » ({ name, type, country }). handle_new_user crée
-- alors, dans la même transaction que le compte, l'organisation et rattache
-- le profil comme admin. Sans cet objet (invitation, compte créé depuis le
-- backoffice), le comportement reste inchangé : profil sans organisation,
-- rattaché ensuite par backoffice_apply_invitation.
--
-- Une organisation invalide fait échouer l'inscription entière : jamais de
-- compte « admin » orphelin ni d'organisation sans admin.
--
-- organizations.self_serve marque ces organisations : elles seules sont
-- soumises au contrôle d'abonnement (migration 20261202000002) ; les
-- organisations créées depuis le backoffice (contrats négociés, pilotes)
-- restent hors contrôle.
-- ---------------------------------------------------------------------------
alter table public.organizations
  add column if not exists self_serve boolean not null default false;

comment on column public.organizations.self_serve is
  'Organisation créée par inscription en ligne : création d''espaces soumise à un abonnement en cours.';

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  signup_organization jsonb := new.raw_user_meta_data -> 'organization';
  organization_name text;
  organization_type text;
  organization_country text;
  new_organization_id uuid;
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

  if jsonb_typeof(signup_organization) = 'object' then
    organization_name := btrim(signup_organization ->> 'name');
    organization_type := nullif(btrim(signup_organization ->> 'type'), '');
    organization_country := upper(nullif(btrim(signup_organization ->> 'country'), ''));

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

    insert into public.organizations (name, type, country, billing_email, self_serve)
    values (organization_name, organization_type, organization_country, lower(new.email), true)
    returning id into new_organization_id;

    update public.profiles
    set organization_id = new_organization_id,
        role = 'admin'
    where id = new.id
      and organization_id is null;
  end if;

  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;
