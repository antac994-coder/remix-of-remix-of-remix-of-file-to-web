/*
# Phủ Hách Hòa — server rules, part 2/3 (migration 11 of 18)

1. Modified functions (all CREATE OR REPLACE)
- `phh_admin_state_view(_doc)`: players receive only their own rumor/deduction/trace entries plus
  published rumors; identity-matched Mật Vọng orders and Chính Giác Cung quests are included.
- `phh_matvong_normalize(_state)`: merges player Mật Vọng state with defaults, weekly quota reset,
  and mirrors the Hòa Kim wallet from the profile.
- `phh_matvong_store_self(_state)`: guarded self-save of the Mật Vọng state (with wallet mirror
  reconciliation under the bank/matvong guards).
- `roulette_investigate_matvong(_rumor_id)`: paid rumor investigation with weekly quota and a
  hidden success rate; witnesses are possible in Hậu cung / Quan trường.
- `matvong_submit_rumor(_scope, _content, _overstep)`: paid rumor submission into the admin queue.
- `matvong_submit_trace(_action, _level, _target, _count, _reason)`: paid request to delete a clue
  or reduce its access count.
- `matvong_submit_deduction(_title, _clues, _content)`: paid weekly deduction submission.

2. Modified triggers
- `profiles_before_update`: non-admins can no longer change username/suspension/approval, and
  once approved the route field plus wallet fields are staff-owned.
- `site_states_before_update`: admin_state queue fields are server-only for players; admin
  sections require their section permission; lot_market requires lots:supreme.

3. Roulette rate controls
- `roulette_set_tqtp_weights` / `roulette_reset_tqtp_weights`: admin weight control, 31 slots.
- tqtp_weights default reset; slot index constraint widened to 0..30.

4. New helper functions
- `phh_profile_payload(_p)`, `phh_add_guard(_data, _unit, _qty)`.

5. Security
- No new tables; all functions keep SECURITY DEFINER with explicit REVOKE/GRANT in part 3.

6. Notes
- Applied verbatim from the project's shipped migration set (part 2 of 3).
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
          where position(ident in lower(coalesce(e->>'name', ''))) > 0), '[]'::jsonb));
      end if;
    end if;
  end if;
  return result;
end;
$function$;

CREATE OR REPLACE FUNCTION public.phh_matvong_normalize(_state jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  defaults jsonb := public.phh_matvong_defaults();
  current_state jsonb := case when jsonb_typeof(_state) = 'object' then _state else '{}'::jsonb end;
  merged jsonb;
  quotas jsonb;
begin
  merged := defaults || current_state;
  if coalesce(current_state->>'weekKey', '') <> public.phh_matvong_week_key() then
    merged := jsonb_set(merged, '{weekKey}', to_jsonb(public.phh_matvong_week_key()), true);
    merged := jsonb_set(merged, '{quotas}', defaults->'quotas', true);
  else
    quotas := (defaults->'quotas') || case when jsonb_typeof(current_state->'quotas') = 'object' then current_state->'quotas' else '{}'::jsonb end;
    quotas := jsonb_set(
      quotas, '{reduceByLvl}',
      (defaults->'quotas'->'reduceByLvl') || case when jsonb_typeof(current_state->'quotas'->'reduceByLvl') = 'object' then current_state->'quotas'->'reduceByLvl' else '{}'::jsonb end,
      true
    );
    merged := jsonb_set(merged, '{quotas}', quotas, true);
  end if;
  if jsonb_typeof(merged->'history') <> 'array' then merged := jsonb_set(merged, '{history}', '[]'::jsonb, true); end if;
  if jsonb_typeof(merged->'rumorInvHistory') <> 'array' then merged := jsonb_set(merged, '{rumorInvHistory}', '[]'::jsonb, true); end if;
  -- Hòa Kim is the player's one wallet; the copy in this document is only a mirror of it.
  return jsonb_set(merged, '{hk}', coalesce((
    select to_jsonb(coalesce((p.data->'assets'->>'hk')::numeric, 0)) from public.profiles p where p.id = auth.uid()), '0'::jsonb), true);
end;
$function$;

CREATE OR REPLACE FUNCTION public.phh_matvong_store_self(_state jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  saved public.profiles;
begin
  if auth.uid() is null then raise exception 'not_allowed'; end if;
  perform set_config('phh.matvong_op', '1', true);
  perform set_config('phh.bank_op', '1', true);
  update public.profiles
    set extras = jsonb_set(case when jsonb_typeof(extras) = 'object' then extras else '{}'::jsonb end, '{matvong}', _state, true),
      data = case when coalesce((_state->>'hk')::numeric, 0) = coalesce((data->'assets'->>'hk')::numeric, 0) then data
      else public.bank_wallet_apply(data, 'hk', (_state->>'hk')::numeric - coalesce((data->'assets'->>'hk')::numeric, 0), jsonb_build_object(
        'id', public.bank_tx_id('ptx'), 'time', public.bank_now(), 'currency', 'HK',
        'amount', (_state->>'hk')::numeric - coalesce((data->'assets'->>'hk')::numeric, 0),
        'category', 'Mật Vọng', 'reason', 'Phí thao tác Mật Vọng')) end
    where id = auth.uid()
    returning * into saved;
  perform set_config('phh.matvong_op', '', true);
  perform set_config('phh.bank_op', '', true);
  if not found then raise exception 'not_allowed'; end if;
  return jsonb_build_object('id', saved.id, 'username', saved.username, 'data', saved.data, 'suspended', saved.suspended, 'approved', saved.approved, 'extras', saved.extras, 'version', saved.version);
end;
$function$;

CREATE OR REPLACE FUNCTION public.roulette_investigate_matvong(_rumor_id text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  player public.profiles;
  own_extras jsonb;
  mv jsonb;
  rumor_doc jsonb;
  rumor jsonb;
  next_doc jsonb;
  state_version integer;
  scope_name text;
  investigation_cost integer;
  current_hk numeric;
  quotas jsonb;
  remaining_quota integer;
  success boolean;
  hidden_rate numeric;
  result_text text;
  own_result text;
  result_code text;
  witness boolean;
  history_item jsonb;
begin
  if auth.uid() is null or (not public.is_active_player() and not public.is_admin_member()) then raise exception 'not_allowed'; end if;
  select * into player from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  own_extras := case when jsonb_typeof(player.extras) = 'object' then player.extras else '{}'::jsonb end;
  mv := public.phh_matvong_normalize(own_extras->'matvong');
  select data, version into rumor_doc, state_version from public.site_states where key = 'admin_state' for update;
  if not found then raise exception 'state_missing'; end if;
  select value into rumor from jsonb_array_elements(case when jsonb_typeof(rumor_doc->'rumors') = 'array' then rumor_doc->'rumors' else '[]'::jsonb end) as q(value) where value->>'id' = _rumor_id limit 1;
  if rumor is null then raise exception 'unknown_rumor'; end if;
  if not public.is_admin_member() and coalesce(rumor->>'status', '') <> 'Đã duyệt' then raise exception 'rumor_not_approved'; end if;
  scope_name := coalesce(rumor->>'scope', '');
  investigation_cost := case scope_name when 'Trà dư tửu hậu' then 70 when 'Hậu cung' then 80 when 'Quan trường' then 60 when 'Thế gia vọng tộc' then 55 else null end;
  if investigation_cost is null then raise exception 'bad_scope'; end if;
  quotas := mv->'quotas';
  begin
    current_hk := coalesce(nullif(mv->>'hk', '')::numeric, 0);
    remaining_quota := coalesce(nullif(quotas->>'invRumor', '')::integer, 0);
  exception when invalid_text_representation or numeric_value_out_of_range then raise exception 'bad_player_state'; end;
  if remaining_quota < 1 then raise exception 'quota_exhausted'; end if;
  if current_hk < investigation_cost then raise exception 'insufficient_hk'; end if;
  select case when rumor->>'overstep' in ('true','false') and (rumor->>'overstep')::boolean then mv_overstep else mv_normal end into hidden_rate from public.phh_roulette_settings where id = 1;
  success := random() * 100 < hidden_rate;
  result_text := case when success then 'Điều tra có kết quả chính xác' else 'Điều tra không có manh mối' end;
  -- Only the investigator learns the name; the public board shows just the outcome.
  own_result := result_text || case when success then ' — người tung tin: ' || coalesce(nullif(rumor->>'author', ''), 'không rõ') else '' end;
  result_code := 'RINV-' || upper(substr(md5(gen_random_uuid()::text), 1, 5));
  witness := scope_name in ('Hậu cung', 'Quan trường');
  mv := jsonb_set(mv, '{hk}', to_jsonb(current_hk - investigation_cost), true);
  mv := jsonb_set(mv, '{quotas,invRumor}', to_jsonb(remaining_quota - 1), true);
  history_item := jsonb_build_object('code', result_code, 'rumorId', _rumor_id, 'scope', scope_name, 'costHK', investigation_cost, 'ok', success, 'result', own_result, 'witness', witness, 'time', to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI'));
  mv := jsonb_set(mv, '{rumorInvHistory}', jsonb_build_array(history_item) || case when jsonb_typeof(mv->'rumorInvHistory') = 'array' then mv->'rumorInvHistory' else '[]'::jsonb end, true);
  next_doc := jsonb_set(rumor_doc, '{rumors}', (
    select coalesce(jsonb_agg(case when value->>'id' = _rumor_id then jsonb_set(value, '{spinResult}', to_jsonb(result_code || ': ' || result_text || case when success and witness then ' (đủ điều kiện thuê NPC làm chứng)' else '' end), true) else value end order by ord), '[]'::jsonb)
    from jsonb_array_elements(rumor_doc->'rumors') with ordinality as q(value, ord)
  ), true);
  perform public.phh_matvong_store_self(mv);
  select * into player from public.profiles where id = auth.uid();
  perform set_config('phh.matvong_op', '1', true);
  update public.site_states set data = next_doc where key = 'admin_state' returning data, version into next_doc, state_version;
  perform set_config('phh.matvong_op', '', true);
  return jsonb_build_object('ok', success, 'code', result_code, 'result', own_result, 'costHK', investigation_cost,
    'profile', jsonb_build_object('id', player.id, 'username', player.username, 'data', player.data, 'suspended', player.suspended, 'approved', player.approved, 'extras', player.extras, 'version', player.version),
    'admin_state', jsonb_build_object('data', public.phh_admin_state_view(next_doc), 'version', state_version));
end;
$function$;

CREATE OR REPLACE FUNCTION public.matvong_submit_rumor(_scope text, _content text, _overstep boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  player public.profiles;
  state jsonb;
  quotas jsonb;
  post_cost integer;
  hk numeric;
  remaining integer;
  item jsonb;
  doc jsonb;
  next_doc jsonb;
  state_version integer;
  stored_profile jsonb;
begin
  if auth.uid() is null or (not public.is_active_player() and not public.is_admin_member()) then raise exception 'not_allowed'; end if;
  if coalesce(trim(_content), '') = '' or length(_content) > 2000 then raise exception 'bad_entry'; end if;
  post_cost := case _scope when 'Trà dư tửu hậu' then 50 when 'Hậu cung' then 60 when 'Quan trường' then 40 when 'Thế gia vọng tộc' then 35 else null end;
  if post_cost is null then raise exception 'bad_scope'; end if;
  select * into player from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  state := public.phh_matvong_normalize(player.extras->'matvong');
  quotas := state->'quotas';
  begin hk := coalesce(nullif(state->>'hk', '')::numeric, 0); remaining := coalesce(nullif(quotas->>'postRumor', '')::integer, 0);
  exception when invalid_text_representation or numeric_value_out_of_range then raise exception 'bad_player_state'; end;
  if remaining < 1 then raise exception 'quota_exhausted'; end if;
  if hk < post_cost then raise exception 'insufficient_hk'; end if;
  state := jsonb_set(state, '{hk}', to_jsonb(hk - post_cost), true);
  state := jsonb_set(state, '{quotas,postRumor}', to_jsonb(remaining - 1), true);
  item := jsonb_build_object('id', 'RM-' || upper(substr(md5(gen_random_uuid()::text), 1, 5)), 'userId', player.id, 'author', coalesce(nullif(trim(player.data->>'identity'), ''), player.username), 'scope', _scope, 'content', trim(_content), 'overstep', coalesce(_overstep, false), 'status', 'Chờ duyệt', 'spinResult', '', 'witnessGranted', false, 'createdAt', to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI'));
  select data, version into doc, state_version from public.site_states where key = 'admin_state' for update;
  if not found then raise exception 'state_missing'; end if;
  next_doc := jsonb_set(doc, '{rumors}', jsonb_build_array(item) || case when jsonb_typeof(doc->'rumors') = 'array' then doc->'rumors' else '[]'::jsonb end, true);
  perform set_config('phh.matvong_op', '1', true);
  update public.site_states set data = next_doc where key = 'admin_state' returning data, version into next_doc, state_version;
  perform set_config('phh.matvong_op', '', true);
  stored_profile := public.phh_matvong_store_self(state);
  return jsonb_build_object('profile', stored_profile, 'admin_state', jsonb_build_object('data', public.phh_admin_state_view(next_doc), 'version', state_version), 'costHK', post_cost);
end;
$function$;

CREATE OR REPLACE FUNCTION public.matvong_submit_trace(_action text, _level text, _target text, _count integer, _reason text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  player public.profiles;
  state jsonb;
  quotas jsonb;
  levels jsonb := '{"Phong Văn":{"delHK":100,"redHK":10,"redLimit":3},"Lược Vụ":{"delHK":150,"redHK":15,"redLimit":3},"Phá Cục":{"delHK":300,"redHK":50,"redLimit":1}}'::jsonb;
  level_info jsonb;
  cost numeric;
  count_value integer;
  hk numeric;
  remain integer;
  item jsonb;
  doc jsonb;
  next_doc jsonb;
  state_version integer;
  stored_profile jsonb;
  is_delete boolean;
begin
  if auth.uid() is null or (not public.is_active_player() and not public.is_admin_member()) then raise exception 'not_allowed'; end if;
  if not public.is_admin_member() and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.data->>'route' = 'Chính tuyến') then raise exception 'main_route_only'; end if;
  if coalesce(trim(_target), '') = '' or coalesce(_action, '') not in ('delete','reduce') then raise exception 'bad_entry'; end if;
  level_info := levels->_level;
  if level_info is null then raise exception 'bad_level'; end if;
  is_delete := _action = 'delete';
  count_value := case when is_delete then 0 else coalesce(_count, 0) end;
  if not is_delete and (count_value < 1 or count_value > (level_info->>'redLimit')::integer) then raise exception 'bad_amount'; end if;
  cost := case when is_delete then (level_info->>'delHK')::numeric else (level_info->>'redHK')::numeric * count_value end;
  select * into player from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  state := public.phh_matvong_normalize(player.extras->'matvong');
  quotas := state->'quotas';
  begin
    hk := coalesce(nullif(state->>'hk', '')::numeric, 0);
    remain := case when is_delete then coalesce(nullif(quotas->>'deleteClue', '')::integer, 0) else coalesce(nullif(quotas->'reduceByLvl'->>_level, '')::integer, 0) end;
  exception when invalid_text_representation or numeric_value_out_of_range then raise exception 'bad_player_state'; end;
  if remain < (case when is_delete then 1 else count_value end) then raise exception 'quota_exhausted'; end if;
  if hk < cost then raise exception 'insufficient_hk'; end if;
  if is_delete then quotas := jsonb_set(quotas, '{deleteClue}', to_jsonb(remain - 1), true);
  else quotas := jsonb_set(quotas, array['reduceByLvl', _level], to_jsonb(remain - count_value), true); end if;
  state := jsonb_set(state, '{hk}', to_jsonb(hk - cost), true);
  state := jsonb_set(state, '{quotas}', quotas, true);
  item := jsonb_build_object('id', 'TR-' || upper(substr(md5(gen_random_uuid()::text), 1, 5)), 'userId', player.id, 'author', coalesce(nullif(trim(player.data->>'identity'), ''), player.username), 'action', _action, 'typeLabel', case when is_delete then 'Xóa manh mối' else 'Giảm người tiếp cận' end, 'lvl', _level, 'target', left(trim(_target), 240), 'count', count_value, 'reason', left(coalesce(_reason, ''), 1000), 'costHK', cost, 'status', 'Chờ QTV xác nhận', 'createdAt', to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI'));
  select data, version into doc, state_version from public.site_states where key = 'admin_state' for update;
  if not found then raise exception 'state_missing'; end if;
  next_doc := jsonb_set(doc, '{traceActions}', jsonb_build_array(item) || case when jsonb_typeof(doc->'traceActions') = 'array' then doc->'traceActions' else '[]'::jsonb end, true);
  perform set_config('phh.matvong_op', '1', true);
  update public.site_states set data = next_doc where key = 'admin_state' returning data, version into next_doc, state_version;
  perform set_config('phh.matvong_op', '', true);
  stored_profile := public.phh_matvong_store_self(state);
  return jsonb_build_object('profile', stored_profile, 'admin_state', jsonb_build_object('data', public.phh_admin_state_view(next_doc), 'version', state_version), 'costHK', cost);
end;
$function$;

CREATE OR REPLACE FUNCTION public.matvong_submit_deduction(_title text, _clues text, _content text)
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
begin
  if auth.uid() is null or (not public.is_active_player() and not public.is_admin_member()) then raise exception 'not_allowed'; end if;
  if not public.is_admin_member() and not exists (select 1 from public.profiles p where p.id = auth.uid() and p.data->>'route' = 'Chính tuyến') then raise exception 'main_route_only'; end if;
  if coalesce(trim(_title), '') = '' or coalesce(trim(_content), '') = '' or length(_title) > 180 or length(coalesce(_clues, '')) > 300 or length(_content) > 8000 then raise exception 'bad_entry'; end if;
  select * into player from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  state := public.phh_matvong_normalize(player.extras->'matvong');
  begin remaining := coalesce(nullif(state->'quotas'->>'deduction', '')::integer, 0);
  exception when invalid_text_representation or numeric_value_out_of_range then raise exception 'bad_player_state'; end;
  if remaining < 1 then raise exception 'quota_exhausted'; end if;
  state := jsonb_set(state, '{quotas,deduction}', to_jsonb(remaining - 1), true);
  valid_clue := coalesce(trim(_clues), '') <> '';
  item := jsonb_build_object('id', 'DD-' || upper(substr(md5(gen_random_uuid()::text), 1, 5)), 'userId', player.id, 'author', coalesce(nullif(trim(player.data->>'identity'), ''), player.username), 'title', trim(_title), 'score', 0, 'rewardHK', 0, 'validClue', valid_clue, 'status', case when valid_clue then 'Chờ xác nhận' else 'Đã hủy' end, 'note', left(case when valid_clue then 'Manh mối: ' || trim(_clues) || ' | ' else '' end || trim(_content), 220), 'createdAt', to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI'));
  select data, version into doc, state_version from public.site_states where key = 'admin_state' for update;
  if not found then raise exception 'state_missing'; end if;
  next_doc := jsonb_set(doc, '{deductions}', jsonb_build_array(item) || case when jsonb_typeof(doc->'deductions') = 'array' then doc->'deductions' else '[]'::jsonb end, true);
  perform set_config('phh.matvong_op', '1', true);
  update public.site_states set data = next_doc where key = 'admin_state' returning data, version into next_doc, state_version;
  perform set_config('phh.matvong_op', '', true);
  stored_profile := public.phh_matvong_store_self(state);
  return jsonb_build_object('profile', stored_profile, 'admin_state', jsonb_build_object('data', public.phh_admin_state_view(next_doc), 'version', state_version));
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
  guarded text[] := array['assets', 'transactions', 'trapLe', 'protection', 'weekly', 'starterGiven', 'stipendWeek'];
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
      if old.approved then guarded := guarded || array['route']; end if;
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

CREATE OR REPLACE FUNCTION public.site_states_before_update()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  queues text[] := array['rumors', 'deductions', 'traceActions'];
  old_doc jsonb := case when jsonb_typeof(old.data) = 'object' then old.data else '{}'::jsonb end;
  new_doc jsonb := case when jsonb_typeof(new.data) = 'object' then new.data else '{}'::jsonb end;
  queue_key text;
begin
  new.key := old.key;
  if old.key = 'admin_state' then new_doc := new_doc - 'mvRates' - 'tqtpWeights'; new.data := new_doc; end if;
  if auth.uid() is not null and coalesce(current_setting('phh.cgc_op', true), '') <> '1' then
    if old.key = 'admin_state' then
      if not public.is_admin_member() then
        if (new_doc - queues) is distinct from (old_doc - queues) then raise exception 'admin_only_fields'; end if;
        if coalesce(current_setting('phh.matvong_op', true), '') <> '1' then
          foreach queue_key in array queues loop
            if (new_doc->queue_key) is distinct from (old_doc->queue_key) then raise exception 'queue_server_only'; end if;
          end loop;
        end if;
      elsif not public.has_admin_perm('system:backup') then
        for queue_key in select x.key from (select jsonb_object_keys(old_doc) as key union select jsonb_object_keys(new_doc)) x loop
          if (old_doc->queue_key) is distinct from (new_doc->queue_key)
             and not (queue_key = any(queues))
             and not public.has_any_admin_perm(public.admin_state_key_perms(queue_key)) then
            if old_doc ? queue_key then new_doc := jsonb_set(new_doc, array[queue_key], old_doc->queue_key);
            else new_doc := new_doc - queue_key; end if;
          end if;
        end loop;
        new.data := new_doc;
      end if;
    elsif old.key = 'lot_market' then
      if not public.has_admin_perm('lots:supreme') and coalesce(current_setting('phh.bank_op', true), '') <> '1' then new.data := old.data; end if;
    elsif not public.has_admin_perm('system:supreme') then new.data := old.data;
    end if;
  end if;
  new.version := old.version + 1;
  new.updated_at := now();
  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.roulette_set_tqtp_weights(_weights jsonb)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  valid_weights boolean;
  total_weight numeric;
begin
  if auth.uid() is null or not public.has_admin_perm('cgc:rates') then raise exception 'not_allowed'; end if;
  if _weights is null or jsonb_typeof(_weights) <> 'array' or jsonb_array_length(_weights) <> 31 then
    raise exception 'bad_weights';
  end if;
  select
    coalesce(bool_and(CASE WHEN jsonb_typeof(value) = 'number' THEN (value #>> '{}')::numeric >= 0 ELSE false END), false),
    coalesce(sum(CASE WHEN jsonb_typeof(value) = 'number' THEN (value #>> '{}')::numeric ELSE 0 END), 0)
    into valid_weights, total_weight
    from jsonb_array_elements(_weights);
  if not valid_weights or total_weight <= 0 then raise exception 'bad_weights'; end if;
  update public.phh_roulette_settings set tqtp_weights = _weights, updated_at = now() where id = 1;
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object(
    'module', 'Chính Giác Cung', 'action', 'Cập nhật tỷ lệ quay TQTP', 'detail', 'Đã lưu trọng số 31 mức thưởng quay.'
  )));
  return true;
end;
$function$;

CREATE OR REPLACE FUNCTION public.roulette_reset_tqtp_weights()
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if auth.uid() is null or not public.has_admin_perm('cgc:rates') then raise exception 'not_allowed'; end if;
  update public.phh_roulette_settings
    set tqtp_weights = '[12,5,4,2,1.5,10,7.5,5,0.5,7,5,5,1,6,1,3,2,2,1,2,1,1,0.5,1,1,0.5,2.5,3,5,1,1]'::jsonb, updated_at = now()
    where id = 1;
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object(
    'module', 'Chính Giác Cung', 'action', 'Khôi phục tỷ lệ quay TQTP', 'detail', 'Đã khôi phục trọng số mặc định.'
  )));
  return true;
end;
$function$;

UPDATE public.phh_roulette_settings SET tqtp_weights = '[12,5,4,2,1.5,10,7.5,5,0.5,7,5,5,1,6,1,3,2,2,1,2,1,1,0.5,1,1,0.5,2.5,3,5,1,1]'::jsonb WHERE id = 1;
ALTER TABLE public.phh_roulette_settings ALTER COLUMN tqtp_weights SET DEFAULT '[12,5,4,2,1.5,10,7.5,5,0.5,7,5,5,1,6,1,3,2,2,1,2,1,1,0.5,1,1,0.5,2.5,3,5,1,1]'::jsonb;
ALTER TABLE public.phh_tqtp_history DROP CONSTRAINT phh_tqtp_history_slot_index_check;
ALTER TABLE public.phh_tqtp_history ADD CONSTRAINT phh_tqtp_history_slot_index_check CHECK (slot_index BETWEEN 0 AND 30);

CREATE FUNCTION public.phh_profile_payload(_p public.profiles)
 RETURNS jsonb LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$ select jsonb_build_object('id', _p.id, 'username', _p.username, 'data', _p.data, 'suspended', _p.suspended, 'approved', _p.approved, 'extras', _p.extras, 'version', _p.version) $function$;

-- Adds hired or won guards to a player's document.
CREATE FUNCTION public.phh_add_guard(_data jsonb, _unit text, _qty integer)
 RETURNS jsonb LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$
  select jsonb_set(coalesce(_data, '{}'::jsonb), '{protection}',
    coalesce(case when jsonb_typeof(_data->'protection') = 'object' then _data->'protection' end, '{}'::jsonb)
      || jsonb_build_object(_unit, coalesce((_data->'protection'->>_unit)::numeric, 0) + _qty))
$function$;
