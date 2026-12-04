-- ---------------------------------------------------------------------------
-- Invitations par l'administrateur d'une organisation, envoyées par Resend :
-- rien n'est rattaché avant l'acceptation, puis tout l'est (organisation,
-- rôle, tous les espaces, y compris ceux créés après).
--
-- Lancement : `supabase test db`, sur une base locale où les migrations de ce
-- dépôt sont appliquées.
-- ---------------------------------------------------------------------------
begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;

select plan(14);

create function pg_temp.as_user(user_id text)
returns void
language sql
as $$
  select set_config('request.jwt.claims',
    jsonb_build_object('sub', user_id, 'role', 'authenticated')::text, true);
$$;

create function pg_temp.as_service()
returns void
language sql
as $$
  select set_config('request.jwt.claims', '{"role": "service_role"}', true);
$$;

-- Un administrateur d'organisation, un analyste de la même organisation,
-- deux espaces.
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
set organization_id = 'a0000000-0000-0000-0000-000000000001', role = 'admin'
where id = '11111111-1111-1111-1111-111111111111';
update public.profiles
set organization_id = 'a0000000-0000-0000-0000-000000000001', role = 'analyste'
where id = '22222222-2222-2222-2222-222222222222';
insert into public.workspaces (id, organization_id, name, kind) values
  ('a0000000-0000-0000-0000-0000000000a1', 'a0000000-0000-0000-0000-000000000001', 'Programme A', 'program'),
  ('a0000000-0000-0000-0000-0000000000a2', 'a0000000-0000-0000-0000-000000000001', 'Programme B', 'program');

-- ---------------------------------------------------------------------------
-- Création
-- ---------------------------------------------------------------------------
select pg_temp.as_user('22222222-2222-2222-2222-222222222222');
set local role authenticated;
select throws_ok(
  $$select public.organization_create_invitation('new@test.local', null, 'pmu')$$,
  '42501', 'ORGANIZATION_ADMIN_REQUIRED',
  'seul un administrateur de l''organisation invite'
);
reset role;

select pg_temp.as_user('11111111-1111-1111-1111-111111111111');
set local role authenticated;
select throws_ok(
  $$select public.organization_create_invitation('analyst@test.local', null, 'pmu')$$,
  '23505', 'USER_ALREADY_IN_ORGANIZATION',
  'un membre de l''organisation ne se réinvite pas'
);
create temp table invitation as
select (public.organization_create_invitation(' New@Test.local ', 'Awa', 'decideur') ->> 'id')::uuid as id;
reset role;

select is(
  (select row(email, role, workspace_role, all_workspaces)::text
   from public.organization_invitations where id = (select id from invitation)),
  row('new@test.local', 'decideur', 'member', true)::text,
  'l''invitation vaut pour tous les espaces, avec le rôle choisi'
);

-- ---------------------------------------------------------------------------
-- Envoi : un jeton, aucun compte
-- ---------------------------------------------------------------------------
select pg_temp.as_service();
select is(
  public.invitation_prepare_delivery(
    (select id from invitation), repeat('a', 64), now() + interval '7 days'
  ) ->> 'organization_name',
  'Ministère du Plan',
  'l''envoi reçoit de quoi rédiger l''e-mail'
);
select is(
  public.invitation_preview(repeat('a', 64)) ->> 'account', 'none',
  'aucun compte n''existe avant l''acceptation'
);
select is(
  public.invitation_preview(repeat('a', 64)) ->> 'status', 'pending',
  'l''invitation est en attente'
);

-- Renvoi : nouveau jeton, l'ancien lien ne marche plus.
select public.invitation_prepare_delivery(
  (select id from invitation), repeat('b', 64), now() + interval '7 days'
);
select throws_ok(
  $$select public.invitation_preview(repeat('a', 64))$$,
  'P0002', 'INVITATION_NOT_FOUND',
  'un lien remplacé ne fonctionne plus'
);

-- ---------------------------------------------------------------------------
-- Acceptation : l'API vient de créer le compte
-- ---------------------------------------------------------------------------
insert into auth.users (id, email, aud, role, email_confirmed_at) values
  ('33333333-3333-3333-3333-333333333333', 'other@test.local', 'authenticated', 'authenticated', now()),
  ('44444444-4444-4444-4444-444444444444', 'new@test.local', 'authenticated', 'authenticated', now());

select throws_ok(
  $$select public.invitation_accept(repeat('b', 64), '33333333-3333-3333-3333-333333333333')$$,
  '22023', 'INVITATION_EMAIL_MISMATCH',
  'seul le compte de l''adresse invitée accepte'
);
select lives_ok(
  $$select public.invitation_accept(repeat('b', 64), '44444444-4444-4444-4444-444444444444')$$,
  'l''invité accepte'
);
select is(
  (select row(organization_id, role)::text from public.profiles
   where id = '44444444-4444-4444-4444-444444444444'),
  row('a0000000-0000-0000-0000-000000000001'::uuid, 'decideur')::text,
  'l''acceptation rattache le compte avec son rôle'
);
select is(
  (select count(*)::integer from public.workspace_members
   where profile_id = '44444444-4444-4444-4444-444444444444' and role = 'member'),
  2,
  'l''invité accède à tous les espaces existants'
);
select throws_ok(
  $$select public.invitation_accept(repeat('b', 64), '44444444-4444-4444-4444-444444444444')$$,
  '22023', 'INVITATION_ALREADY_ACCEPTED',
  'un lien ne sert qu''une fois'
);

-- Espace créé après : l'invité y est ajouté.
insert into public.workspaces (id, organization_id, name, kind, created_by)
values ('a0000000-0000-0000-0000-0000000000a3', 'a0000000-0000-0000-0000-000000000001',
        'Programme C', 'program', '11111111-1111-1111-1111-111111111111');
select ok(
  exists (select 1 from public.workspace_members
          where profile_id = '44444444-4444-4444-4444-444444444444'
            and workspace_id = 'a0000000-0000-0000-0000-0000000000a3'),
  'un espace créé après l''acceptation est ouvert à l''invité'
);

-- Lien expiré : rien n'est rattaché.
reset role;
select pg_temp.as_user('11111111-1111-1111-1111-111111111111');
set local role authenticated;
create temp table late as
select (public.organization_create_invitation('late@test.local', null, 'pmu') ->> 'id')::uuid as id;
reset role;
select pg_temp.as_service();
select public.invitation_prepare_delivery(
  (select id from late), repeat('c', 64), now() - interval '1 minute'
);
select throws_ok(
  $$select public.invitation_accept(repeat('c', 64), '33333333-3333-3333-3333-333333333333')$$,
  '22023', 'INVITATION_EXPIRED',
  'un lien expiré n''est plus accepté'
);

select * from finish();
rollback;
