-- ---------------------------------------------------------------------------
-- Renommer son organisation : réservé à son administrateur (admin ou
-- superadmin rattaché, via assert_organization_admin). Le nom est nettoyé
-- (espaces de bord) et ne peut pas être vide.
--
-- Erreurs métier en 22023 (et non 42501) : PostgREST répondrait 403 et le
-- client perdrait le code.
-- ---------------------------------------------------------------------------
create or replace function public.organization_rename(p_name text)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  caller_organization_id uuid := public.assert_organization_admin();
  normalized_name text := btrim(coalesce(p_name, ''));
begin
  if normalized_name = '' then
    raise exception 'ORGANIZATION_NAME_REQUIRED' using errcode = '22023';
  end if;

  if char_length(normalized_name) > 160 then
    raise exception 'ORGANIZATION_NAME_TOO_LONG' using errcode = '22023';
  end if;

  update public.organizations
  set name = normalized_name
  where id = caller_organization_id;

  return normalized_name;
end;
$$;

revoke execute on function public.organization_rename(text) from public, anon;
grant execute on function public.organization_rename(text) to authenticated;
