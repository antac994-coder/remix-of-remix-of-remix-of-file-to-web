-- Kho manh mối chỉ nằm trên máy chủ; điểm bảo hộ, lượt quay, bổng lộc, chuyển và bán lại do máy chủ tính.

-- ========== Kho manh mối ==========
CREATE TABLE public.phh_clues (
  id integer PRIMARY KEY,
  data jsonb NOT NULL
);
CREATE TABLE public.phh_clue_offers (
  user_id uuid PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  kw text NOT NULL, lvl text NOT NULL, reason text NOT NULL,
  clue_ids integer[] NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.phh_clue_draws (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  clue_id integer NOT NULL,
  code text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, clue_id)
);
CREATE INDEX phh_clue_draws_clue_idx ON public.phh_clue_draws (clue_id);
-- No policies on purpose: only the matvong_* functions read or write these tables.
REVOKE ALL ON public.phh_clues, public.phh_clue_offers, public.phh_clue_draws FROM anon, authenticated;
GRANT ALL ON public.phh_clues, public.phh_clue_offers, public.phh_clue_draws TO service_role;
ALTER TABLE public.phh_clues ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.phh_clue_offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.phh_clue_draws ENABLE ROW LEVEL SECURITY;
-- Manh mối được chuyển bằng bản sao dữ liệu riêng của dự án.

CREATE FUNCTION public.phh_clues_live(_all boolean)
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
     and (_all or coalesce((select doc.d->>'showPhuBac' from doc), '') = 'true'
          or lower(concat_ws(' ', m.data->>'case', m.data->>'kw', m.data->>'box', m.data->>'text'))
             !~ '(phủ bạc|vụ án 3|tiền giả|sinh kim)')
$function$;

CREATE FUNCTION public.matvong_clue_vault()
 RETURNS jsonb
 LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if auth.uid() is null or not public.has_any_admin_perm(array['matvong:clues','matvong:spoiler','matvong:deduction','matvong:trace']) then
    raise exception 'not_allowed';
  end if;
  return (select coalesce(jsonb_agg(c.data order by c.id), '[]'::jsonb) from public.phh_clues c);
end;
$function$;

-- Draws up to six boxes for a keyword. Only the box labels leave the server.
CREATE FUNCTION public.matvong_offer(_kw text, _lvl text, _reason text)
 RETURNS jsonb
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  player public.profiles;
  needle text := lower(trim(coalesce(_kw, '')));
  top integer := case _lvl when 'Phong Văn' then 1 when 'Lược Vụ' then 2 when 'Phá Cục' then 3 end;
  ids integer[];
begin
  select * into player from public.profiles where id = auth.uid();
  if not found or not (public.is_active_player() or public.is_admin_member()) then raise exception 'not_allowed'; end if;
  if not public.is_admin_member() and coalesce(player.data->>'route', '') <> 'Chính tuyến' then raise exception 'main_route_only'; end if;
  if top is null then raise exception 'bad_level'; end if;
  if length(needle) < 3 or length(needle) > 80 or trim(coalesce(_reason, '')) = '' or length(_reason) > 1000 then raise exception 'bad_entry'; end if;
  select array_agg(x.id) into ids from (
    select c.id from (
      select l.id, case l.data->>'lvl' when 'PHONG VĂN' then 1 when 'LƯỢC VỤ' then 2 when 'PHÁ CỤC' then 3 else 0 end as rank, l.data
        from public.phh_clues_live(false) l
    ) c
     where c.rank <= top
       and position(needle in lower(concat_ws(' ', c.data->>'kw', c.data->>'box', c.data->>'text'))) > 0
       and not exists (select 1 from public.phh_clue_draws d where d.user_id = player.id and d.clue_id = c.id)
       and (coalesce(c.data->>'acc', '') !~ '^[0-9]{1,6}$'
            or (select count(*) from public.phh_clue_draws d where d.clue_id = c.id) < (c.data->>'acc')::integer)
     order by (c.rank = top) desc, random()
     limit 6
  ) x;
  if ids is null then raise exception 'no_clue'; end if;
  select array_agg(i order by random()) into ids from unnest(ids) i;
  insert into public.phh_clue_offers (user_id, kw, lvl, reason, clue_ids)
    values (player.id, trim(_kw), _lvl, trim(_reason), ids)
    on conflict (user_id) do update set kw = excluded.kw, lvl = excluded.lvl, reason = excluded.reason,
      clue_ids = excluded.clue_ids, created_at = now();
  return (select jsonb_agg(l.data->>'box' order by x.ord)
            from unnest(ids) with ordinality x(id, ord) join public.phh_clues_live(true) l on l.id = x.id);
end;
$function$;

-- Opens one box of the current offer: charges the orders and hands over the clue's text.
CREATE FUNCTION public.matvong_open(_box integer)
 RETURNS jsonb
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  player public.profiles;
  offer public.phh_clue_offers;
  clue jsonb;
  v_clue integer;
  state jsonb;
  entry jsonb;
  cost integer;
  tokens integer;
begin
  if not (public.is_active_player() or public.is_admin_member()) then raise exception 'not_allowed'; end if;
  select * into player from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  select * into offer from public.phh_clue_offers where user_id = player.id for update;
  if not found or _box is null or _box < 1 or _box > cardinality(offer.clue_ids) then raise exception 'no_clue'; end if;
  v_clue := offer.clue_ids[_box];
  perform pg_advisory_xact_lock(hashtext('phh_clue'), v_clue);
  select l.data into clue from public.phh_clues_live(false) l where l.id = v_clue;
  if clue is null then raise exception 'no_clue'; end if;
  if coalesce(clue->>'acc', '') ~ '^[0-9]{1,6}$'
     and (select count(*) from public.phh_clue_draws d where d.clue_id = v_clue) >= (clue->>'acc')::integer then
    raise exception 'clue_full';
  end if;
  cost := case offer.lvl when 'Phong Văn' then 1 when 'Lược Vụ' then 2 else 3 end;
  state := public.phh_matvong_normalize(player.extras->'matvong');
  tokens := coalesce((state->>'tokens')::integer, 0);
  if tokens < cost then raise exception 'insufficient_tokens'; end if;
  entry := jsonb_build_object(
    'code', 'MVL-' || upper(substr(md5(gen_random_uuid()::text), 1, 5)), 'cost', cost,
    'time', to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI'),
    'kw', offer.kw, 'lvl', offer.lvl, 'reason', offer.reason, 'box', clue->>'box', 'text', clue->>'text',
    'case', clue->>'case', 'window', clue->>'time', 'canDel', clue->>'canDel');
  insert into public.phh_clue_draws (user_id, clue_id, code) values (player.id, v_clue, entry->>'code');
  delete from public.phh_clue_offers where user_id = player.id;
  state := jsonb_set(state, '{tokens}', to_jsonb(tokens - cost), true);
  state := jsonb_set(state, '{history}', jsonb_build_array(entry) || coalesce(state->'history', '[]'::jsonb), true);
  return jsonb_build_object('profile', public.phh_matvong_store_self(state), 'entry', entry);
end;
$function$;
DROP FUNCTION public.matvong_draw_clue(jsonb);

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

DROP FUNCTION public.roulette_spin_tqtp();
-- Uses one spin, picks a prize and pays it: money, guards and Mật Vọng orders at once, the rest goes to the staff's quest list.
CREATE FUNCTION public.roulette_spin_tqtp()
 RETURNS jsonb
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  prizes constant jsonb := '[["hb",50],["hb",100],["hb",120],["hb",150],["hb",500],["hk",5],["hk",10],["hk",15],["hk",100],["giadinh",2],["giadinh",5],["hove",5],["hove",10],["thive",2],["thive",5],["amve",1],["amve",2],["amve",3],["amve",5],["tusi",1],["tusi",2],["tusi",3],["tusi",5],["quest","Quý nhân tương trợ I"],["quest","Quý nhân tương trợ II"],["quest","Quý nhân tương trợ III"],["quest","Cơ duyên kỳ ngộ (hint ẩn phù hợp)"],["quest","Cơ duyên kỳ ngộ (chức sắc cao hơn)"],["quest","Cơ duyên kỳ ngộ (có tính trợ lực)"],["tokens",1],["tokens",2]]';
  p public.profiles;
  weights jsonb;
  remaining numeric;
  slot integer;
  i integer;
  kind text;
  doc jsonb;
  mv jsonb;
  t text := public.bank_now();
begin
  if not (public.is_active_player() or public.is_admin_member()) then raise exception 'not_allowed'; end if;
  select * into p from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  if coalesce((p.data->'assets'->>'spins')::numeric, 0) < 1 then raise exception 'no_spins'; end if;
  select tqtp_weights into weights from public.phh_roulette_settings where id = 1;
  select random() * sum((value #>> '{}')::numeric) into remaining from jsonb_array_elements(weights);
  if remaining is null or jsonb_array_length(weights) <> 31 then raise exception 'bad_weights'; end if;
  for i in 0..30 loop
    if (weights->>i)::numeric > 0 then
      slot := i;
      exit when remaining < (weights->>i)::numeric;
    end if;
    remaining := remaining - (weights->>i)::numeric;
  end loop;
  if slot is null then raise exception 'bad_weights'; end if;
  kind := prizes->slot->>0;
  doc := jsonb_set(p.data, '{assets,spins}', to_jsonb((p.data->'assets'->>'spins')::numeric - 1));
  if kind in ('hb', 'hk') then
    doc := public.bank_wallet_apply(doc, kind, (prizes->slot->>1)::numeric, jsonb_build_object(
      'id', public.bank_tx_id('ptx'), 'time', t, 'currency', upper(kind), 'amount', (prizes->slot->>1)::numeric,
      'category', 'Thiên Quan Tứ Phúc', 'reason', 'Phúc phần vòng quay Chính Giác Cung'));
  elsif kind = 'tokens' then
    mv := public.phh_matvong_normalize(p.extras->'matvong');
    mv := jsonb_set(mv, '{tokens}', to_jsonb(least(999, coalesce((mv->>'tokens')::integer, 0) + (prizes->slot->>1)::integer)));
  elsif kind = 'quest' then
    perform set_config('phh.cgc_op', '1', true);
    update public.site_states set data = jsonb_set(data, '{cgcQuests}', jsonb_build_array(jsonb_build_object(
        'id', public.bank_tx_id('cq'), 'ocName', coalesce(nullif(trim(p.data->>'identity'), ''), p.username), 'userId', p.id,
        'type', prizes->slot->>1, 'reward', 'Phúc phần Thiên Quan Tứ Phúc', 'status', 'Chờ QTV thực hiện', 'time', t))
      || case when jsonb_typeof(data->'cgcQuests') = 'array' then data->'cgcQuests' else '[]'::jsonb end)
     where key = 'admin_state';
    perform set_config('phh.cgc_op', '', true);
  else
    doc := public.phh_add_guard(doc, kind, (prizes->slot->>1)::integer);
  end if;
  perform set_config('phh.bank_op', '1', true);
  perform set_config('phh.matvong_op', '1', true);
  update public.profiles set data = doc,
      extras = case when mv is null then extras else jsonb_set(coalesce(extras, '{}'::jsonb), '{matvong}', mv) end
    where id = p.id returning * into p;
  perform set_config('phh.bank_op', '', true);
  perform set_config('phh.matvong_op', '', true);
  insert into public.phh_tqtp_history (user_id, slot_index) values (p.id, slot);
  return jsonb_build_object('slot', slot, 'profile', public.phh_profile_payload(p));
end;
$function$;

CREATE FUNCTION public.cgc_grant_spins(_username text, _delta integer)
 RETURNS integer
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  p public.profiles;
  total numeric;
begin
  if auth.uid() is null or not public.has_admin_perm('cgc:wheel') then raise exception 'not_allowed'; end if;
  if _delta is null or _delta = 0 or abs(_delta) > 100 then raise exception 'bad_amount'; end if;
  select * into p from public.profiles where username = lower(trim(_username)) for update;
  if not found then raise exception 'user_not_found'; end if;
  total := greatest(0, coalesce((p.data->'assets'->>'spins')::numeric, 0) + _delta);
  perform set_config('phh.bank_op', '1', true);
  update public.profiles set data = jsonb_set(data, '{assets}', coalesce(data->'assets', '{}'::jsonb) || jsonb_build_object('spins', total)) where id = p.id;
  perform set_config('phh.bank_op', '', true);
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object('module', 'Chính Giác Cung', 'action', 'Cấp lượt quay', 'detail', p.username || ': ' || _delta)));
  return total;
end;
$function$;

-- ========== Tiền ==========
-- Weekly counters restart Friday 09:00, together with the Mật Vọng quotas.
CREATE FUNCTION public.bank_week(_data jsonb)
 RETURNS jsonb LANGUAGE sql STABLE SET search_path TO 'public'
AS $function$
  select case when _data->'weekly'->>'key' = public.phh_matvong_week_key() then _data->'weekly'
    else jsonb_build_object('key', public.phh_matvong_week_key(), 'sold', 0, 'rites', '{}'::jsonb) end
$function$;

CREATE FUNCTION public.bank_transfer(_username text, _amount integer, _note text)
 RETURNS jsonb
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  p public.profiles;
  q public.profiles;
  target uuid;
  t text := public.bank_now();
  note text := left(trim(coalesce(_note, '')), 200);
begin
  if not public.is_active_player() then raise exception 'not_allowed'; end if;
  if _amount is null or _amount <= 0 or _amount > 1000000000 then raise exception 'bad_amount'; end if;
  select id into target from public.profiles where username = lower(trim(_username)) and approved and not suspended;
  if target is null or target = auth.uid() then raise exception 'unknown_recipient'; end if;
  perform 1 from public.profiles where id in (auth.uid(), target) order by id for update;
  select * into p from public.profiles where id = auth.uid();
  select * into q from public.profiles where id = target;
  if coalesce((p.data->'assets'->>'hb')::numeric, 0) < _amount then raise exception 'insufficient_funds'; end if;
  perform set_config('phh.bank_op', '1', true);
  update public.profiles set data = public.bank_wallet_apply(data, 'hb', _amount, jsonb_build_object(
    'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB', 'amount', _amount, 'category', 'Nhận Hòa Bạc',
    'reason', 'Nhận từ ' || p.username || case when note = '' then '' else ': ' || note end)) where id = q.id;
  update public.profiles set data = public.bank_wallet_apply(data, 'hb', -_amount, jsonb_build_object(
    'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB', 'amount', -_amount, 'category', 'Chuyển Hòa Bạc',
    'reason', 'Chuyển cho ' || q.username || case when note = '' then '' else ': ' || note end)) where id = p.id returning * into p;
  perform set_config('phh.bank_op', '', true);
  return jsonb_build_object('profile', public.phh_profile_payload(p));
end;
$function$;

CREATE OR REPLACE FUNCTION public.bank_offering(_action text, _name text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  uid uuid := auth.uid();
  p public.profiles;
  t text := public.bank_now();
  price record;
  bag jsonb;
  item jsonb;
  doc jsonb;
  step integer;
  merit numeric;
  used numeric;
  gain numeric;
  week jsonb;
  day text := to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD');
begin
  if uid is null then raise exception 'not_allowed'; end if;
  if not public.has_admin_perm('players:manage') and not public.is_active_player() then raise exception 'not_allowed'; end if;
  if _action not in ('buy', 'offer', 'remove', 'sell') then raise exception 'bad_action'; end if;
  select * into p from public.profiles where id = uid for update;
  if not found then raise exception 'not_allowed'; end if;
  doc := case when jsonb_typeof(p.data) = 'object' then p.data else '{}'::jsonb end;
  bag := case when jsonb_typeof(doc->'trapLe') = 'array' then doc->'trapLe' else '[]'::jsonb end;
  select e.value into item from jsonb_array_elements(bag) e where e.value->>'name' = _name limit 1;
  select * into price from public.bank_offering_price(_name);

  if _action = 'buy' then
    if price is null or price.hb is null then raise exception 'unknown_item'; end if;
    if coalesce((doc->'assets'->>'hb')::numeric, 0) < price.hb then raise exception 'insufficient_funds'; end if;
    if price.hb > 0 then
      doc := public.bank_wallet_apply(doc, 'hb', -price.hb, jsonb_build_object(
        'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB', 'amount', -price.hb,
        'category', 'Mua lễ vật Chính Giác', 'reason', 'Mua ' || _name || ' (x1) vào Tráp Lễ'));
    end if;
    step := 1;
    if item is null then
      bag := bag || jsonb_build_array(jsonb_build_object(
        'name', _name, 'grp', price.grp, 'cd', price.cd, 'hb', price.hb, 'qty', 0));
    end if;
  else
    if item is null or coalesce((item->>'qty')::integer, 0) <= 0 then raise exception 'item_not_in_bag'; end if;
    step := -1;
    if _action = 'offer' then
      merit := coalesce(price.cd, (item->>'cd')::numeric, 0);
      -- One rite is a day's offerings: at most 100 merit each, two a week.
      week := public.bank_week(doc);
      used := coalesce((week->'rites'->>day)::numeric, 0);
      if not (week->'rites' ? day) and (select count(*) from jsonb_object_keys(week->'rites')) >= 2 then raise exception 'rite_quota'; end if;
      if used + merit > 100 then raise exception 'rite_full'; end if;
      doc := jsonb_set(doc, '{weekly}', jsonb_set(week, array['rites', day], to_jsonb(used + merit)));
      doc := public.bank_wallet_apply(doc, 'cd', merit, jsonb_build_object(
        'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'CĐ', 'amount', merit,
        'category', 'Dâng lễ Chính Giác', 'reason', 'Dâng "' || _name || '" tại Chính Giác Cung'));
    elsif _action = 'sell' then
      gain := floor(coalesce(price.hb, (item->>'hb')::numeric, 0) * 0.7);
      week := public.bank_week(doc);
      if coalesce((week->>'sold')::numeric, 0) + gain > 5000 then raise exception 'sell_quota'; end if;
      doc := jsonb_set(doc, '{weekly}', jsonb_set(week, '{sold}', to_jsonb(coalesce((week->>'sold')::numeric, 0) + gain)));
      doc := public.bank_wallet_apply(doc, 'hb', gain, jsonb_build_object(
        'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB', 'amount', gain,
        'category', 'Bán lại lễ vật', 'reason', 'Bán lại "' || _name || '" (70% giá mua)'));
    end if;
  end if;

  select coalesce(jsonb_agg(
           case when e.value->>'name' = _name
                then jsonb_set(e.value, '{qty}', to_jsonb(coalesce((e.value->>'qty')::integer, 0) + step))
                else e.value end
           order by e.ord)
         filter (where not (e.value->>'name' = _name and coalesce((e.value->>'qty')::integer, 0) + step <= 0)),
         '[]'::jsonb)
    into bag
    from jsonb_array_elements(bag) with ordinality as e(value, ord);
  doc := jsonb_set(doc, '{trapLe}', bag);

  perform set_config('phh.bank_op', '1', true);
  update public.profiles set data = doc where id = uid returning * into p;
  perform set_config('phh.bank_op', '', true);

  return jsonb_build_object(
    'profile', jsonb_build_object('id', p.id, 'username', p.username, 'data', p.data,
      'suspended', p.suspended, 'approved', p.approved, 'version', p.version));
end;
$function$;
-- Pays what is due without anyone asking: the newcomer's gift once, then each week's stipend from 22/1.
CREATE FUNCTION public.bank_auto_credit()
 RETURNS boolean
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  p public.profiles;
  doc jsonb;
  t text := public.bank_now();
  today date := (now() AT TIME ZONE 'Asia/Ho_Chi_Minh')::date;
  week_no integer := floor((today - date '2027-01-22') / 7.0)::integer + 1;
  last_no integer;
  hb numeric;
  hk numeric;
  weeks integer;
  gift numeric;
begin
  if not public.is_active_player() then return false; end if;
  select * into p from public.profiles where id = auth.uid() for update;
  if public.phh_is_auto_username(p.username) then return false; end if;
  doc := p.data;
  hb := coalesce((doc->'assets'->>'stipendHB')::numeric, 0);
  hk := coalesce((doc->'assets'->>'stipendHK')::numeric, 0);
  if coalesce(doc->>'starterGiven', '') <> 'true' then
    -- A quarter of a month's stipend is one week of it; everyone else starts with 120 HB.
    gift := case when hb > 0 then hb else 120 end;
    doc := public.bank_wallet_apply(doc, 'hk', 10, jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', t,
      'currency', 'HK', 'amount', 10, 'category', 'Quà tân thủ', 'reason', 'Quà tặng tân thủ'));
    doc := public.bank_wallet_apply(doc, 'hb', gift, jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', t,
      'currency', 'HB', 'amount', gift, 'category', 'Gia sản ban đầu', 'reason', 'Gia sản ban đầu'));
    doc := doc || '{"starterGiven": true}'::jsonb;
  end if;
  last_no := (doc->>'stipendWeek')::integer;
  if week_no >= 1 and (hb > 0 or hk > 0) and week_no > coalesce(last_no, week_no - 1) then
    weeks := week_no - coalesce(last_no, week_no - 1);
    if hb > 0 then
      doc := public.bank_wallet_apply(doc, 'hb', hb * weeks, jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', t,
        'currency', 'HB', 'amount', hb * weeks, 'category', 'Bổng lộc', 'reason', 'Bổng lộc ' || weeks || ' tuần'));
    end if;
    if hk > 0 then
      doc := public.bank_wallet_apply(doc, 'hk', hk * weeks, jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', t,
        'currency', 'HK', 'amount', hk * weeks, 'category', 'Bổng lộc', 'reason', 'Bổng lộc ' || weeks || ' tuần'));
    end if;
    doc := doc || jsonb_build_object('stipendWeek', week_no);
  elsif last_no is not null and hb = 0 and hk = 0 and week_no > last_no then
    doc := doc || jsonb_build_object('stipendWeek', week_no);
  end if;
  if doc = p.data then return false; end if;
  perform set_config('phh.bank_op', '1', true);
  update public.profiles set data = doc where id = p.id;
  perform set_config('phh.bank_op', '', true);
  return true;
end;
$function$;

-- Hires guards. The player pays all of it, or the clan fund pays the HB part once its manager approves within 72 hours.
CREATE FUNCTION public.tcl_hire(_unit text, _qty integer, _family boolean, _note text)
 RETURNS jsonb
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  prices constant jsonb := '{"tusi":["Tử sĩ",65,1000],"amve":["Ám vệ",40,500],"thive":["Thị vệ",15,400],"hove":["Hộ vệ",10,250],"giadinh":["Gia đinh",5,200]}';
  item jsonb := prices->_unit;
  p public.profiles;
  c public.clans;
  hk numeric;
  hb numeric;
  t text := public.bank_now();
  oid text := public.bank_tx_id('tcl');
  label text;
  ord jsonb;
  doc jsonb;
  invoices jsonb;
begin
  if not public.is_active_player() then raise exception 'not_allowed'; end if;
  if item is null then raise exception 'unknown_item'; end if;
  if _qty is null or _qty < 1 or _qty > 99 then raise exception 'bad_amount'; end if;
  hk := (item->>1)::numeric * _qty;
  hb := (item->>2)::numeric * _qty;
  label := (item->>0) || ' × ' || _qty;
  if coalesce(_family, false) then
    -- Same lock order as bank_clan_decide: the clan first, then the wallet.
    select * into c from public.clans where public.is_clan_member(data) order by id limit 1 for update;
    if not found then raise exception 'clan_not_found'; end if;
    if coalesce((c.data->>'locked')::boolean, false) then raise exception 'clan_locked'; end if;
  end if;
  select * into p from public.profiles where id = auth.uid() for update;
  ord := jsonb_build_object('id', oid, 'time', t, 'unitKey', _unit, 'unitName', item->>0, 'qty', _qty, 'hk', hk, 'hb', hb,
    'payMode', case when _family then 'family' else 'self' end, 'note', left(trim(coalesce(_note, '')), 200),
    'status', case when _family then 'Chờ gia tộc thanh toán (72h)' else 'Đã thanh toán' end);
  doc := p.data;
  if coalesce((doc->'assets'->>'hk')::numeric, 0) < hk then raise exception 'insufficient_funds'; end if;
  perform set_config('phh.bank_op', '1', true);
  if coalesce(_family, false) then
    invoices := case when jsonb_typeof(c.data->'invoices') = 'array' then c.data->'invoices' else '[]'::jsonb end;
    if (select count(*) from jsonb_array_elements(invoices) e where e->>'status' = 'pending' and e->>'requesterId' = p.id::text) >= 20 then
      raise exception 'too_many_pending';
    end if;
    update public.clans set data = jsonb_set(data, '{invoices}', jsonb_build_array(jsonb_build_object(
        'id', public.bank_tx_id('inv'), 'code', 'HD-' || lpad((jsonb_array_length(invoices) + 1)::text, 2, '0'),
        'time', t, 'kind', 'sub', 'requester', p.username, 'requesterId', p.id::text, 'item', 'Trường Canh Lệnh: ' || label,
        'vendor', 'Trường Canh Lệnh', 'category', 'Trường Canh Lệnh', 'amount', hb,
        'note', 'Hết hạn sau 72 giờ. Người đặt tự trả ' || hk || ' HK khi duyệt.', 'status', 'pending', 'decidedBy', '', 'decidedAt', '', 'decisionNote', '',
        'expiresAt', now() + interval '72 hours', 'goods', jsonb_build_object('orderId', oid, 'unit', _unit, 'qty', _qty, 'hk', hk))) || invoices)
      where id = c.id returning * into c;
  else
    if coalesce((doc->'assets'->>'hb')::numeric, 0) < hb then raise exception 'insufficient_funds'; end if;
    doc := public.bank_wallet_apply(doc, 'hk', -hk, jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HK',
      'amount', -hk, 'category', 'Trường Canh Lệnh', 'reason', 'Thuê ' || label));
    doc := public.bank_wallet_apply(doc, 'hb', -hb, jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB',
      'amount', -hb, 'category', 'Trường Canh Lệnh', 'reason', 'Thuê ' || label));
    doc := public.phh_add_guard(doc, _unit, _qty);
  end if;
  doc := jsonb_set(doc, '{protection}', coalesce(doc->'protection', '{}'::jsonb) || jsonb_build_object('orders',
    jsonb_build_array(ord) || case when jsonb_typeof(doc->'protection'->'orders') = 'array' then doc->'protection'->'orders' else '[]'::jsonb end));
  update public.profiles set data = doc where id = p.id returning * into p;
  perform set_config('phh.bank_op', '', true);
  return jsonb_build_object('profile', public.phh_profile_payload(p))
    || case when c.id is null then '{}'::jsonb else jsonb_build_object('clan', jsonb_build_object('id', c.id, 'data', c.data, 'version', c.version)) end;
end;
$function$;

CREATE FUNCTION public.phh_order_status(_data jsonb, _order_id text, _status text)
 RETURNS jsonb LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$
  select case when jsonb_typeof(_data->'protection'->'orders') = 'array' then jsonb_set(_data, '{protection,orders}', coalesce((
    select jsonb_agg(case when e.value->>'id' = _order_id then e.value || jsonb_build_object('status', _status) else e.value end order by e.ord)
      from jsonb_array_elements(_data->'protection'->'orders') with ordinality e(value, ord)), '[]'::jsonb)) else _data end
$function$;

CREATE OR REPLACE FUNCTION public.bank_clan_decide(_clan_id text, _invoice_id text, _approve boolean, _note text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  uid uuid := auth.uid();
  admin boolean;
  p public.profiles;
  rp public.profiles;
  c public.clans;
  t text := public.bank_now();
  idx integer;
  inv jsonb;
  kind text;
  amount numeric;
  balance numeric;
  tx jsonb;
  result jsonb;
  goods jsonb;
  expired boolean;
begin
  if uid is null then raise exception 'not_allowed'; end if;
  admin := public.has_admin_perm('clans:supreme');
  select * into p from public.profiles where id = uid;
  if not found then raise exception 'not_allowed'; end if;
  select * into c from public.clans where id = _clan_id for update;
  if not found then raise exception 'clan_not_found'; end if;
  if not admin and not public.is_clan_manager(c.data) then raise exception 'not_allowed'; end if;
  if coalesce((c.data->>'locked')::boolean, false) then raise exception 'clan_locked'; end if;

  select (e.ord - 1)::integer, e.value into idx, inv
    from jsonb_array_elements(
      case when jsonb_typeof(c.data->'invoices') = 'array' then c.data->'invoices' else '[]'::jsonb end
    ) with ordinality as e(value, ord)
   where e.value->>'id' = _invoice_id
   limit 1;
  if inv is null or inv->>'status' is distinct from 'pending' then raise exception 'invoice_not_pending'; end if;

  goods := inv->'goods';
  expired := goods is not null and coalesce((inv->>'expiresAt')::timestamptz < now(), false);
  if goods is not null then
    select * into rp from public.profiles where id::text = inv->>'requesterId' for update;
    if not found then raise exception 'not_allowed'; end if;
  end if;
  if not coalesce(_approve, false) or expired then
    if goods is not null then
      perform set_config('phh.bank_op', '1', true);
      update public.profiles set data = public.phh_order_status(data, goods->>'orderId',
        case when expired then 'Đã hủy (quá 72 giờ)' else 'Gia tộc từ chối' end) where id = rp.id;
    end if;
    perform set_config('phh.bank_op', '1', true);
    update public.clans
       set data = jsonb_set(data, array['invoices', idx::text], inv || jsonb_build_object(
         'status', 'rejected', 'decidedBy', p.username, 'decidedAt', t,
         'decisionNote', case when expired then 'Tự hủy vì quá 72 giờ' else left(trim(coalesce(_note, '')), 300) end))
     where id = _clan_id
     returning * into c;
    perform set_config('phh.bank_op', '', true);
    return jsonb_build_object('clan', jsonb_build_object('id', c.id, 'data', c.data, 'version', c.version));
  end if;

  kind := coalesce(nullif(inv->>'kind', ''), 'sub');
  amount := round(coalesce((inv->>'amount')::numeric, 0));
  if amount <= 0 then raise exception 'bad_amount'; end if;
  balance := coalesce((c.data->>'balanceHB')::numeric, 0);

  if kind = 'add' then
    balance := balance + amount;
    tx := jsonb_build_object(
      'id', public.bank_tx_id('tx'), 'time', t, 'type', 'add', 'amount', amount,
      'balanceAfter', balance, 'actor', p.username,
      'note', 'Duyệt đề nghị cộng quỹ ' || coalesce(inv->>'code', '') || ' của ' || coalesce(inv->>'requester', '') || ' — ' || coalesce(inv->>'item', ''));
  elsif kind = 'withdraw' then
    if amount > balance then raise exception 'insufficient_funds'; end if;
    -- The approved amount leaves the fund and lands in the requester's own wallet.
    select * into rp from public.profiles where id::text = inv->>'requesterId' for update;
    if not found then raise exception 'not_allowed'; end if;
    balance := balance - amount;
    tx := jsonb_build_object(
      'id', public.bank_tx_id('tx'), 'time', t, 'type', 'invoice_paid', 'amount', -amount,
      'balanceAfter', balance, 'actor', p.username,
      'note', 'Duyệt rút quỹ ' || coalesce(inv->>'code', '') || ' về ví của ' || rp.username || ' — ' || coalesce(inv->>'item', ''));
  else
    if amount > balance then raise exception 'insufficient_funds'; end if;
    balance := balance - amount;
    tx := jsonb_build_object(
      'id', public.bank_tx_id('tx'), 'time', t, 'type', 'invoice_paid', 'amount', -amount,
      'balanceAfter', balance, 'actor', p.username,
      'note', 'Duyệt đề nghị trừ quỹ ' || coalesce(inv->>'code', '') || ' của ' || coalesce(inv->>'requester', '') || ' — ' || coalesce(inv->>'item', ''));
  end if;

  perform set_config('phh.bank_op', '1', true);
  if goods is not null then
    if coalesce((rp.data->'assets'->>'hk')::numeric, 0) < (goods->>'hk')::numeric then raise exception 'requester_short_hk'; end if;
    update public.profiles
       set data = public.phh_order_status(public.phh_add_guard(public.bank_wallet_apply(data, 'hk', -(goods->>'hk')::numeric, jsonb_build_object(
         'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HK', 'amount', -(goods->>'hk')::numeric,
         'category', 'Trường Canh Lệnh', 'reason', coalesce(inv->>'item', ''))), goods->>'unit', (goods->>'qty')::integer), goods->>'orderId', 'Đã thanh toán')
     where id = rp.id
     returning * into rp;
  end if;
  if kind = 'withdraw' then
    update public.profiles
       set data = public.bank_wallet_apply(data, 'hb', amount, jsonb_build_object(
         'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB', 'amount', amount,
         'category', 'Rút quỹ gia tộc', 'type', 'Rút quỹ gia tộc',
         'reason', 'Rút quỹ ' || coalesce(c.data->>'name', '') || ': ' || coalesce(inv->>'item', ''),
         'note', 'Rút quỹ ' || coalesce(c.data->>'name', '') || ': ' || coalesce(inv->>'item', '')))
     where id = rp.id
     returning * into rp;
  end if;
  update public.clans
     set data = jsonb_set(
       jsonb_set(
         jsonb_set(data, array['invoices', idx::text], inv || jsonb_build_object(
           'status', 'paid', 'decidedBy', p.username, 'decidedAt', t,
           'decisionNote', case when kind = 'add' then 'Đã duyệt cộng vào công quỹ'
                                when kind = 'withdraw' then 'Đã duyệt, tiền đã về ví người rút'
                                else 'Đã duyệt chi từ công quỹ' end)),
         '{balanceHB}', to_jsonb(balance)),
       '{transactions}',
       jsonb_build_array(tx)
       || coalesce(case when jsonb_typeof(data->'transactions') = 'array' then data->'transactions' end, '[]'::jsonb))
   where id = _clan_id
   returning * into c;
  perform set_config('phh.bank_op', '', true);

  result := jsonb_build_object('clan', jsonb_build_object('id', c.id, 'data', c.data, 'version', c.version));
  if (kind = 'withdraw' or goods is not null) and rp.id = uid then
    result := result || jsonb_build_object('profile', jsonb_build_object('id', rp.id, 'username', rp.username, 'data', rp.data,
      'suspended', rp.suspended, 'approved', rp.approved, 'version', rp.version));
  end if;
  return result;
end;
$function$;
REVOKE ALL ON FUNCTION public.phh_clues_live(boolean) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.phh_profile_payload(public.profiles) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.phh_add_guard(jsonb, text, integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.bank_week(jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.phh_order_status(jsonb, text, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.matvong_clue_vault() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.matvong_offer(text, text, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.matvong_open(integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.roulette_spin_tqtp() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.cgc_grant_spins(text, integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.bank_transfer(text, integer, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.bank_auto_credit() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.tcl_hire(text, integer, boolean, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.matvong_clue_vault() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.matvong_offer(text, text, text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.matvong_open(integer) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.roulette_spin_tqtp() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.cgc_grant_spins(text, integer) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.bank_transfer(text, integer, text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.bank_auto_credit() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.tcl_hire(text, integer, boolean, text) TO authenticated, service_role;
