-- ---------------------------------------------------------------------------
-- Renommage de l'organisation : son administrateur seulement.
--
-- Lancement : `supabase test db`, sur une base locale où les migrations de ce
-- dépôt sont appliquées.
-- ---------------------------------------------------------------------------
begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;

select plan(6);

create function pg_temp.as_user(user_id text)
returns void
language sql
as $$
  select set_config('request.jwt.claims',
    jsonb_build_object('sub', user_id, 'role', 'authenticated')::text, true);
$$;

insert into auth.users (id, email, aud, role, email_confirmed_at) values
  ('11111111-1111-1111-1111-111111111111', 'admin@test.local', 'authenticated', 'authenticated', now()),
  ('22222222-2222-2222-2222-222222222222', 'analyst@test.local', 'authenticated', 'authenticated', now());
insert into public.profiles (id) values
  ('11111111-1111-1111-1111-111111111111'),
  ('22222222-2222-2222-2222-222222222222')
on conflict (id) do nothing;
insert into public.organizations (id, name)
values ('a0000000-0000-0000-0000-000000000001', 'Ministère du Plan');
update public.profiles
set organization_id = 'a0000000-0000-0000-0000-000000000001',
    role = case id
      when '11111111-1111-1111-1111-111111111111' then 'admin'
      else 'analyste'
    end
where id in ('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222');

set local role authenticated;

-- Un membre non administrateur ne renomme pas.
select pg_temp.as_user('22222222-2222-2222-2222-222222222222');
select throws_ok(
  $$ select public.organization_rename('Autre nom') $$,
  '42501', 'ORGANIZATION_ADMIN_REQUIRED',
  'un analyste ne peut pas renommer l''organisation'
);

-- L'administrateur renomme ; le nom est nettoyé.
select pg_temp.as_user('11111111-1111-1111-1111-111111111111');
select is(
  public.organization_rename('  Ministère de l''Économie  '),
  'Ministère de l''Économie',
  'l''administrateur renomme son organisation'
);
select is(
  (select name from public.organizations where id = 'a0000000-0000-0000-0000-000000000001'),
  'Ministère de l''Économie',
  'le nouveau nom est enregistré'
);

select throws_ok(
  $$ select public.organization_rename('   ') $$,
  '22023', 'ORGANIZATION_NAME_REQUIRED',
  'un nom vide est refusé'
);
select throws_ok(
  $$ select public.organization_rename(repeat('x', 161)) $$,
  '22023', 'ORGANIZATION_NAME_TOO_LONG',
  'un nom trop long est refusé'
);

reset role;
set local role anon;
select throws_ok(
  $$ select public.organization_rename('Anonyme') $$,
  '42501', null,
  'un visiteur anonyme ne peut pas appeler la fonction'
);

select * from finish();
rollback;
