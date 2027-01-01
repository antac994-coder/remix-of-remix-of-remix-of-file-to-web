/*
# Phủ Hách Hòa — server rules, part 2 fix (migration 11 of 18)

1. Modified functions
- `phh_admin_state_view(_doc)`: re-applied verbatim — the Chính Giác Cung quest filter must match
  on the `ocName` field (previous application mistakenly matched `name`).

2. Notes
- Verbatim from the shipped migration set; CREATE OR REPLACE, safe to re-run.
*/

CREATE OR REPLACE FUNCTION public.phh_admin_state_view(_doc jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  doc jsonb := case when jsonb_typeof(_doc) = 'object' then _doc else '{}'::jsonb end;
  result jsonb := '{}'::jsonb;
  k text;
  ident text;
begin
  if auth.uid() is not null and public.is_admin_member() then return doc; end if;
  foreach k in array array['lastReset','showPhuBac','deductions','traceActions'] loop
    if k in ('deductions','traceActions') then
      -- A player gets only their own requests.
      result := result || jsonb_build_object(k, coalesce((
        select jsonb_agg(e.value order by e.ord) from jsonb_array_elements(
          case when jsonb_typeof(doc->k) = 'array' then doc->k else '[]'::jsonb end) with ordinality e(value, ord)
         where e.value->>'userId' = auth.uid()::text), '[]'::jsonb));
    elsif doc ? k then result := result || jsonb_build_object(k, doc->k); end if;
  end loop;
  -- Published rumors, without who spread them; the author still sees their own request.
  result := result || jsonb_build_object('rumors', coalesce((
    select jsonb_agg(case when e.value->>'userId' = auth.uid()::text then e.value else e.value - 'author' - 'userId' - 'overstep' end order by e.ord)
      from jsonb_array_elements(case when jsonb_typeof(doc->'rumors') = 'array' then doc->'rumors' else '[]'::jsonb end) with ordinality e(value, ord)
     where e.value->>'status' = 'Đã duyệt' or e.value->>'userId' = auth.uid()::text), '[]'::jsonb));
  if auth.uid() is not null then
    select lower(trim(coalesce(p.data->>'identity', ''))) into ident
      from public.profiles p where p.id = auth.uid() and p.approved and not p.suspended;
    if ident is not null and length(ident) >= 3 then
      if jsonb_typeof(doc->'mtadProfiles') = 'array' then
        result := result || jsonb_build_object('mtadProfiles', coalesce((
          select jsonb_agg(e) from jsonb_array_elements(doc->'mtadProfiles') e
          where position(ident in lower(coalesce(e->>'name', ''))) > 0), '[]'::jsonb));
      end if;
      if jsonb_typeof(doc->'cgcQuests') = 'array' then
        result := result || jsonb_build_object('cgcQuests', coalesce((
          select jsonb_agg(e) from jsonb_array_elements(doc->'cgcQuests') e
          where position(ident in lower(coalesce(e->>'ocName', ''))) > 0), '[]'::jsonb));
      end if;
    end if;
  end if;
  return result;
end;
$function$;
