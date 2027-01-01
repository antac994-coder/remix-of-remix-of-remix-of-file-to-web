/*
# Phủ Hách Hòa — player-to-player rules, part 3/3 (migration 14 of 18)

1. New tables and functions
- New table `phh_cases` (title, hidden clue_case, opened_on, closed; RLS on, revoked from
  web roles, no policies on purpose — only the case_* functions touch it).
- `phh_clue_open`: a clue marked "Ngày 2 - Ngày 5" lives on those days of its case; one
  whose case has no opening day is not limited.
- `case_list`, `case_save` (staff open or edit a case).
- `phh_clues_live`: now also filters clues by their case's opening days.
- `matvong_submit_case`: one player sends at most two files per case, each with the link
  to their clue summary post; the weekly two still apply. Replaces the free-title
  submission (`matvong_submit_deduction` is revoked from everyone here).
- `phh_rumor_reaches`: a "Thế gia vọng tộc" rumor reaches 15 people drawn at random from
  the Đại tộc and Trung tộc; the same 15 every time it is read.

2. Replaced functions
- `phh_admin_state_view` (rumor reach), `profiles_before_update` (guardLoans guarded).

3. Final grants for every function in this migration (explicit statements replacing the
   shipped DO-loop, because the runner rejects top-level END blocks).

4. Notes
- Applied verbatim from the project's shipped migration set (part 3 of 3).
*/

-- ---------- Cases ----------
-- Opened by staff. The players see the public title; clue_case ties it to the hidden clue set and stays with staff.
CREATE TABLE public.phh_cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  clue_case text,
  opened_on date NOT NULL,
  closed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX phh_cases_clue_case_idx ON public.phh_cases (clue_case) WHERE clue_case IS NOT NULL;
-- No policies on purpose: only the case_* functions read or write this table.
REVOKE ALL ON public.phh_cases FROM anon, authenticated;
GRANT ALL ON public.phh_cases TO service_role;
ALTER TABLE public.phh_cases ENABLE ROW LEVEL SECURITY;

-- A clue marked "Ngày 2 - Ngày 5" lives on those days of its case; one whose case has no opening day is not limited.
CREATE FUNCTION public.phh_clue_open(_clue jsonb)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  select coalesce((
    select not c.closed and d.today >= c.opened_on and (w.r is null
        or d.today between c.opened_on + (w.r[1]::integer - 1) and c.opened_on + (w.r[2]::integer - 1))
      from public.phh_cases c,
        (select (now() AT TIME ZONE 'Asia/Ho_Chi_Minh')::date as today) d,
        (select regexp_match(coalesce(_clue->>'time', ''), 'Ngày\s*(\d{1,3})\s*-\s*Ngày\s*(\d{1,3})') as r) w
     where c.clue_case = _clue->>'case'), true)
$function$;

CREATE FUNCTION public.case_list()
 RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  staff boolean := public.has_any_admin_perm(array['matvong:clues', 'matvong:deduction']);
  today date := (now() AT TIME ZONE 'Asia/Ho_Chi_Minh')::date;
begin
  if not (staff or public.is_active_player()) then raise exception 'not_allowed'; end if;
  return jsonb_build_object('staff', staff, 'today', today,
    'cases', coalesce((select jsonb_agg(jsonb_build_object('id', c.id, 'title', c.title, 'openedOn', c.opened_on, 'closed', c.closed,
        'used', (select count(*) from public.site_states s, jsonb_array_elements(case when jsonb_typeof(s.data->'deductions') = 'array' then s.data->'deductions' else '[]'::jsonb end) e
          where s.key = 'admin_state' and e->>'userId' = auth.uid()::text and e->>'caseId' = c.id::text))
        || case when staff then jsonb_build_object('clueCase', c.clue_case) else '{}'::jsonb end order by c.opened_on desc, c.created_at desc)
      from public.phh_cases c where staff or (not c.closed and c.opened_on <= today)), '[]'::jsonb))
    || case when staff then jsonb_build_object('clueCases', coalesce((select jsonb_agg(distinct l.data->>'case') from public.phh_clues_live(true) l
      where coalesce(l.data->>'case', '') <> ''), '[]'::jsonb)) else '{}'::jsonb end;
end;
$function$;

CREATE FUNCTION public.case_save(_id uuid, _title text, _clue_case text, _opened_on date, _closed boolean)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  clue text := nullif(trim(coalesce(_clue_case, '')), '');
begin
  if auth.uid() is null or not public.has_any_admin_perm(array['matvong:clues', 'matvong:deduction']) then raise exception 'not_allowed'; end if;
  if length(trim(coalesce(_title, ''))) < 3 or length(_title) > 160 or _opened_on is null then raise exception 'bad_entry'; end if;
  if clue is not null and exists (select 1 from public.phh_cases where clue_case = clue and id is distinct from _id) then raise exception 'case_taken'; end if;
  if _id is null then
    insert into public.phh_cases (title, clue_case, opened_on, closed) values (trim(_title), clue, _opened_on, coalesce(_closed, false));
  else
    update public.phh_cases set title = trim(_title), clue_case = clue, opened_on = _opened_on, closed = coalesce(_closed, false) where id = _id;
    if not found then raise exception 'unknown_target'; end if;
  end if;
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object('module', 'Mật Vọng', 'action', case when _id is null then 'Mở vụ án' else 'Sửa vụ án' end, 'detail', trim(_title))));
  return public.case_list();
end;
$function$;

CREATE OR REPLACE FUNCTION public.phh_clues_live(_all boolean)
 RETURNS TABLE(id integer, data jsonb)
 LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  with doc as (select s.data as d from public.site_states s where s.key = 'admin_state'),
  merged as (
    select c.id, c.data || coalesce(doc.d->'clueOverrides'->c.id::text, '{}'::jsonb) as data from public.phh_clues c left join doc on true
    union all
    select (e->>'id')::integer, e from doc,
      jsonb_array_elements(case when jsonb_typeof(doc.d->'customClues') = 'array' then doc.d->'customClues' else '[]'::jsonb end) e
     where e->>'id' ~ '^[0-9]{1,9}$'
  )
  select m.id, m.data from merged m
   where coalesce(m.data->>'_deleted', '') <> 'true'
     and (_all or public.phh_clue_open(m.data))
     and (_all or coalesce((select doc.d->>'showPhuBac' from doc), '') = 'true'
          or lower(concat_ws(' ', m.data->>'case', m.data->>'kw', m.data->>'box', m.data->>'text'))
             !~ '(phủ bạc|vụ án 3|tiền giả|sinh kim)')
$function$;

-- One player sends at most two files per case, each with the link to their clue summary post; the weekly two still apply.
CREATE FUNCTION public.matvong_submit_case(_case_id uuid, _link text, _clues text, _content text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  player public.profiles;
  state jsonb;
  remaining integer;
  item jsonb;
  doc jsonb;
  next_doc jsonb;
  state_version integer;
  stored_profile jsonb;
  valid_clue boolean;
  v_case public.phh_cases;
  link text := trim(coalesce(_link, ''));
begin
  if auth.uid() is null or (not public.is_active_player() and not public.is_admin_member()) then raise exception 'not_allowed'; end if;
  if not public.is_admin_member() and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.data->>'route' = 'Chính tuyến') then raise exception 'main_route_only'; end if;
  if link !~* '^https?://[^\s<>"'']+$' or length(link) > 500 then raise exception 'bad_link'; end if;
  if coalesce(trim(_content), '') = '' or length(coalesce(_clues, '')) > 300 or length(_content) > 8000 then raise exception 'bad_entry'; end if;
  select * into v_case from public.phh_cases where id = _case_id and not closed and opened_on <= (now() AT TIME ZONE 'Asia/Ho_Chi_Minh')::date;
  if not found then raise exception 'case_closed'; end if;
  select * into player from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  state := public.phh_matvong_normalize(player.extras->'matvong');
  begin remaining := coalesce(nullif(state->'quotas'->>'deduction', '')::integer, 0);
  exception when invalid_text_representation or numeric_value_out_of_range then raise exception 'bad_player_state'; end;
  if remaining < 1 then raise exception 'quota_exhausted'; end if;
  state := jsonb_set(state, '{quotas,deduction}', to_jsonb(remaining - 1), true);
  valid_clue := coalesce(trim(_clues), '') <> '';
  item := jsonb_build_object('id', 'DD-' || upper(substr(md5(gen_random_uuid()::text), 1, 5)), 'userId', player.id, 'author', coalesce(nullif(trim(player.data->>'identity'), ''), player.username), 'title', v_case.title, 'caseId', v_case.id, 'link', link, 'score', 0, 'rewardHK', 0, 'validClue', valid_clue, 'status', case when valid_clue then 'Chờ xác nhận' else 'Đã hủy' end, 'note', left(case when valid_clue then 'Manh mối: ' || trim(_clues) || ' | ' else '' end || trim(_content), 220), 'content', trim(_content), 'clues', trim(coalesce(_clues, '')), 'createdAt', to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI'));
  select data, version into doc, state_version from public.site_states where key = 'admin_state' for update;
  if not found then raise exception 'state_missing'; end if;
  if (select count(*) from jsonb_array_elements(case when jsonb_typeof(doc->'deductions') = 'array' then doc->'deductions' else '[]'::jsonb end) e
      where e->>'userId' = player.id::text and e->>'caseId' = v_case.id::text) >= 2 then raise exception 'case_quota'; end if;
  next_doc := jsonb_set(doc, '{deductions}', jsonb_build_array(item) || case when jsonb_typeof(doc->'deductions') = 'array' then doc->'deductions' else '[]'::jsonb end, true);
  perform set_config('phh.matvong_op', '1', true);
  update public.site_states set data = next_doc where key = 'admin_state' returning data, version into next_doc, state_version;
  perform set_config('phh.matvong_op', '', true);
  stored_profile := public.phh_matvong_store_self(state);
  return jsonb_build_object('profile', stored_profile, 'admin_state', jsonb_build_object('data', public.phh_admin_state_view(next_doc), 'version', state_version));
end;
$function$;

-- A "Thế gia vọng tộc" rumor reaches 15 people drawn at random from the Đại tộc and Trung tộc; the same 15 every time it is read.
CREATE FUNCTION public.phh_rumor_reaches(_rumor_id text, _username text)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  select _username in (
    select p.username from public.profiles p
     where p.approved and not p.suspended
       and exists (select 1 from public.clans c where c.data->>'tier' in ('Đại tộc', 'Trung tộc') and public.phh_in_clan(c.data, p.username))
     order by md5(coalesce(_rumor_id, '') || p.id::text) limit 15)
$function$;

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
  fac text;
  uname text;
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
  select p.data->>'faction', p.username into fac, uname
    from public.profiles p where p.id = auth.uid() and p.approved and not p.suspended;
  -- Published rumors, without who spread them; the author still sees their own request.
  result := result || jsonb_build_object('rumors', coalesce((
    select jsonb_agg(case when e.value->>'userId' = auth.uid()::text then e.value else e.value - 'author' - 'userId' - 'overstep' end order by e.ord)
      from jsonb_array_elements(case when jsonb_typeof(doc->'rumors') = 'array' then doc->'rumors' else '[]'::jsonb end) with ordinality e(value, ord)
     where e.value->>'userId' = auth.uid()::text or (e.value->>'status' = 'Đã duyệt' and case e.value->>'scope'
         when 'Hậu cung' then fac = 'Hậu cung' when 'Quan trường' then fac = 'Quan lại'
         when 'Thế gia vọng tộc' then coalesce(public.phh_rumor_reaches(e.value->>'id', uname), false) else true end)), '[]'::jsonb));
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

CREATE OR REPLACE FUNCTION public.profiles_before_update()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  note jsonb;
  guarded text[] := array['assets', 'transactions', 'trapLe', 'protection', 'weekly', 'starterGiven', 'stipendWeek', 'assassins', 'assassinOrders', 'vouchers', 'meritClaims', 'riteUnlocked', 'guardLoans'];
begin
  new.id := old.id;
  new.created_at := old.created_at;
  if auth.uid() is not null and not public.has_admin_perm('players:manage')
     and coalesce(current_setting('phh.admin_op', true), '') <> '1' then
    new.username := old.username;
    new.suspended := old.suspended;
    new.approved := old.approved;
    if coalesce(current_setting('phh.bank_op', true), '') <> '1' then
      -- Once approved, the route decides who may use the clue system, so staff own it.
      if old.approved then guarded := guarded || array['route', 'faction']; end if;
      note := public.bank_pick(new.data->'protection', array['locationNote', 'targets']);
      new.data := (case when jsonb_typeof(new.data) = 'object' then new.data else '{}'::jsonb end - guarded)
        || public.bank_pick(old.data, guarded);
      if note <> '{}'::jsonb then
        new.data := jsonb_set(new.data, '{protection}', coalesce(new.data->'protection', '{}'::jsonb) || note);
      end if;
    end if;
  end if;
  new.version := old.version + 1;
  new.updated_at := now();
  return new;
end;
$function$;

-- The old free-title submission is replaced by matvong_submit_case.
REVOKE ALL ON FUNCTION public.matvong_submit_deduction(text, text, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.phh_loans(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_loans(jsonb) TO service_role;
REVOKE ALL ON FUNCTION public.guard_lend(text, integer, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.guard_lend(text, integer, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.guard_recall(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.guard_recall(text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.phh_items_add(jsonb, jsonb, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_items_add(jsonb, jsonb, integer) TO service_role;
REVOKE ALL ON FUNCTION public.phh_item_of(jsonb, text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_item_of(jsonb, text, integer) TO service_role;
REVOKE ALL ON FUNCTION public.item_send(text, integer, text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.item_send(text, integer, text, integer) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.item_offers() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.item_offers() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.item_offer_close(uuid, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.item_offer_close(uuid, boolean) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.phh_stock_log(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_stock_log(jsonb) TO service_role;
REVOKE ALL ON FUNCTION public.item_to_clan(text, text, integer, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.item_to_clan(text, text, integer, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.clan_item_request(text, text, integer, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.clan_item_request(text, text, integer, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.clan_item_decide(text, text, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.clan_item_decide(text, text, boolean) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.deed_transfer(text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.deed_transfer(text, text, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.phh_clue_open(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_clue_open(jsonb) TO service_role;
REVOKE ALL ON FUNCTION public.case_list() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.case_list() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.case_save(uuid, text, text, date, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.case_save(uuid, text, text, date, boolean) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.matvong_submit_case(uuid, text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.matvong_submit_case(uuid, text, text, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.phh_rumor_reaches(text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_rumor_reaches(text, text) TO service_role;
