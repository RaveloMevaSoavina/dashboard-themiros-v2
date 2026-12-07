-- ---------------------------------------------------------------------------
-- Analyse dépassée : paramètres ou corpus modifiés depuis la dernière analyse
--
-- Le bandeau en tête de chaque écran de l'espace signale que les résultats
-- ne reflètent plus ce que lirait le moteur. Deux causes :
--   - le corpus (CA-6.2) : déjà suivi par run_documents / run_corpus_changed ;
--   - les paramètres : parameters_changed_at, ci-dessous, comparé à la date
--     de la dernière analyse.
--
-- Un paramètre, c'est ce que lit le moteur hors documents :
--   - le cadre : piliers (poids, nom, description, ajout, retrait), leurs
--     variables et critères, les critères, une nouvelle version du cadre ;
--   - la fiche de l'espace (onglet Général) : type, étape, pays, années,
--     thèmes, bailleurs, langues attendues. Le nom n'en est pas un.
-- L'ordre d'affichage des piliers et les horodatages ne comptent pas : une
-- validation sans modification ne déclenche rien.
-- ---------------------------------------------------------------------------

alter table public.workspaces
  add column if not exists parameters_changed_at timestamptz;

comment on column public.workspaces.parameters_changed_at is
  'Dernière modification d''un paramètre lu par le moteur (cadre, fiche de l''espace).';

create or replace function public.touch_workspace_parameters(p_workspace_id uuid)
returns void
language sql
security definer
set search_path = public
as $$
  update public.workspaces
  set parameters_changed_at = now()
  where id = p_workspace_id;
$$;

revoke execute on function public.touch_workspace_parameters(uuid)
  from public, anon, authenticated;

-- Une ligne a-t-elle vraiment changé (hors ordre d'affichage et horodatages) ?
create or replace function public.parameter_row_changed(p_old jsonb, p_new jsonb)
returns boolean
language sql
immutable
as $$
  select p_old - array['order_index', 'updated_at', 'created_at']
    is distinct from p_new - array['order_index', 'updated_at', 'created_at'];
$$;

-- ---------------------------------------------------------------------------
-- Cadre : frameworks, pillars, criteria (rattachés par framework_id)
-- ---------------------------------------------------------------------------
create or replace function public.touch_parameters_from_framework_row()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  row_data jsonb := to_jsonb(coalesce(new, old));
  target_workspace_id uuid;
begin
  if tg_op = 'UPDATE'
    and not public.parameter_row_changed(to_jsonb(old), to_jsonb(new))
  then
    return null;
  end if;

  if tg_table_name = 'frameworks' then
    target_workspace_id := (row_data ->> 'workspace_id')::uuid;
  else
    select f.workspace_id into target_workspace_id
    from public.frameworks f
    where f.id = (row_data ->> 'framework_id')::uuid;
  end if;

  if target_workspace_id is not null then
    perform public.touch_workspace_parameters(target_workspace_id);
  end if;
  return null;
end;
$$;

-- frameworks : seulement une nouvelle version (le statut validé/brouillon
-- n'est pas un paramètre ; ses piliers et critères suivent leurs triggers).
drop trigger if exists touch_workspace_parameters on public.frameworks;
create trigger touch_workspace_parameters
after insert on public.frameworks
for each row execute function public.touch_parameters_from_framework_row();

drop trigger if exists touch_workspace_parameters on public.pillars;
create trigger touch_workspace_parameters
after insert or update or delete on public.pillars
for each row execute function public.touch_parameters_from_framework_row();

drop trigger if exists touch_workspace_parameters on public.criteria;
create trigger touch_workspace_parameters
after insert or update or delete on public.criteria
for each row execute function public.touch_parameters_from_framework_row();

-- ---------------------------------------------------------------------------
-- Rattachés à un pilier : pillar_variables, pillar_criteria
-- ---------------------------------------------------------------------------
create or replace function public.touch_parameters_from_pillar_row()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  target_workspace_id uuid;
begin
  if tg_op = 'UPDATE'
    and not public.parameter_row_changed(to_jsonb(old), to_jsonb(new))
  then
    return null;
  end if;

  select f.workspace_id into target_workspace_id
  from public.pillars p
  join public.frameworks f on f.id = p.framework_id
  where p.id = coalesce(new.pillar_id, old.pillar_id);

  if target_workspace_id is not null then
    perform public.touch_workspace_parameters(target_workspace_id);
  end if;
  return null;
end;
$$;

drop trigger if exists touch_workspace_parameters on public.pillar_variables;
create trigger touch_workspace_parameters
after insert or update or delete on public.pillar_variables
for each row execute function public.touch_parameters_from_pillar_row();

drop trigger if exists touch_workspace_parameters on public.pillar_criteria;
create trigger touch_workspace_parameters
after insert or update or delete on public.pillar_criteria
for each row execute function public.touch_parameters_from_pillar_row();

-- ---------------------------------------------------------------------------
-- Fiche de l'espace
-- ---------------------------------------------------------------------------
create or replace function public.touch_parameters_from_workspace()
returns trigger
language plpgsql
as $$
begin
  if (new.kind, new.declared_stage, new.target_country, new.financiers,
      new.themes, new.expected_languages, new.start_year, new.end_year)
    is distinct from
     (old.kind, old.declared_stage, old.target_country, old.financiers,
      old.themes, old.expected_languages, old.start_year, old.end_year)
  then
    new.parameters_changed_at := now();
  end if;
  return new;
end;
$$;

drop trigger if exists touch_workspace_parameters on public.workspaces;
create trigger touch_workspace_parameters
before update on public.workspaces
for each row execute function public.touch_parameters_from_workspace();

-- ---------------------------------------------------------------------------
-- Lecture : la dernière analyse est-elle dépassée ?
--
-- Référence : la dernière analyse lancée (en attente, en cours ou terminée ;
-- un échec ne compte pas), à condition qu'une analyse ait déjà abouti. Une
-- relance fait donc disparaître le bandeau aussitôt.
--   - parameters : un paramètre a changé après son lancement ;
--   - corpus : le corpus éligible diffère de celui qu'elle a figé
--     (run_corpus_changed : un ajout puis un retrait du même document ne
--     compte pas).
-- Droits de l'appelant (RLS) : un non-membre obtient false partout.
-- ---------------------------------------------------------------------------
drop function if exists public.workspace_parameters_changed(uuid);

create or replace function public.workspace_analysis_outdated(p_workspace_id uuid)
returns jsonb
language sql
stable
set search_path = public
as $$
  with reference_run as (
    select r.id, r.created_at
    from public.runs r
    where r.workspace_id = p_workspace_id and r.status <> 'failed'
    order by r.created_at desc
    limit 1
  ),
  outdated as (
    select
      coalesce(w.parameters_changed_at > rr.created_at, false) as parameters,
      public.run_corpus_changed(rr.id) as corpus
    from public.workspaces w
    join reference_run rr on true
    where w.id = p_workspace_id
      and exists (
        select 1 from public.runs r
        where r.workspace_id = p_workspace_id and r.status = 'completed'
      )
  )
  select coalesce(
    (select jsonb_build_object('parameters', parameters, 'corpus', corpus) from outdated),
    jsonb_build_object('parameters', false, 'corpus', false)
  );
$$;

revoke execute on function public.workspace_analysis_outdated(uuid) from public, anon;
grant execute on function public.workspace_analysis_outdated(uuid) to authenticated;
