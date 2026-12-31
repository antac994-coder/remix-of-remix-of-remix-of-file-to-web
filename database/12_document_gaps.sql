-- Tính năng còn thiếu so với tài liệu: sát thủ Đoạn Huyền Cục, lực lượng gia tộc, mốc công đức,
-- lịch bài chính tuyến, chấm suy luận tự trả thưởng, tin đồn theo phạm vi.


-- Head of the clan or a member titled "Chủ mẫu": the only ones who may hand out clan guards.
CREATE FUNCTION public.is_clan_steward(_data jsonb)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  select public.is_clan_head(_data) or exists (
    select 1 from public.profiles p, jsonb_array_elements(
      case when jsonb_typeof(_data->'members') = 'array' then _data->'members' else '[]'::jsonb end) m
     where p.id = auth.uid() and p.approved and not p.suspended
       and lower(m->>'name') = p.username and lower(coalesce(m->>'title', '')) like 'chủ mẫu%')
$function$;

-- True when this username belongs to the clan.
CREATE FUNCTION public.phh_in_clan(_data jsonb, _username text)
 RETURNS boolean LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$
  select lower(coalesce(_data->'head'->>'name', '')) = _username or lower(coalesce(_data->'managerA'->>'name', '')) = _username
    or exists (select 1 from jsonb_array_elements(case when jsonb_typeof(_data->'members') = 'array' then _data->'members' else '[]'::jsonb end) m
      where lower(m->>'name') = _username)
$function$;

CREATE FUNCTION public.phh_guard_info(_unit text)
 RETURNS TABLE(label text, pts numeric, placed boolean) LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$
  select v.label, v.pts::numeric, v.placed from (values ('tusi','Tử sĩ',20,false), ('amve','Ám vệ',12,false), ('thive','Thị vệ',8,false),
    ('hove','Hộ vệ',5,true), ('giadinh','Gia đinh',3,true)) v(unit, label, pts, placed) where v.unit = _unit
$function$;

-- Adds guards to a clan's pool, joining an entry of the same kind at the same place.
CREATE FUNCTION public.phh_clan_add_guard(_data jsonb, _unit text, _qty integer, _place text)
 RETURNS jsonb LANGUAGE plpgsql VOLATILE SET search_path TO 'public'
AS $function$
declare
  g record;
  guards jsonb := case when jsonb_typeof(_data->'guards') = 'array' then _data->'guards' else '[]'::jsonb end;
  spot text;
  found_id text;
begin
  select * into g from public.phh_guard_info(_unit);
  if not found then raise exception 'unknown_item'; end if;
  spot := case when g.placed then coalesce(nullif(left(trim(_place), 120), ''), nullif(_data->>'hq', ''), 'Phủ đệ gia tộc') else 'Chưa nhận chủ' end;
  select e->>'id' into found_id from jsonb_array_elements(guards) e where e->>'type' = g.label and e->>'assignedTo' = spot limit 1;
  if found_id is null then
    guards := guards || jsonb_build_array(jsonb_build_object('id', public.bank_tx_id('grd'), 'type', g.label,
      'count', _qty, 'defensePts', _qty * g.pts, 'assignedTo', spot));
  else
    select jsonb_agg(case when e.value->>'id' = found_id then e.value || jsonb_build_object(
        'count', (e.value->>'count')::integer + _qty, 'defensePts', ((e.value->>'count')::integer + _qty) * g.pts) else e.value end order by e.ord)
      into guards from jsonb_array_elements(guards) with ordinality e(value, ord);
  end if;
  return jsonb_set(coalesce(_data, '{}'::jsonb), '{guards}', guards);
end;
$function$;

CREATE FUNCTION public.phh_clan_payload(_c public.clans)
 RETURNS jsonb LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$ select jsonb_build_object('id', _c.id, 'data', _c.data, 'version', _c.version) $function$;

-- Steward: gives a guard its master, or moves a Hộ vệ to another place. Gia đinh stay where they are.
CREATE FUNCTION public.clan_guard_assign(_clan_id text, _guard_id text, _qty integer, _target text)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  c public.clans;
  p public.profiles;
  entry jsonb;
  unit_key text;
  g record;
  left_over integer;
  guards jsonb;
  target text := left(trim(coalesce(_target, '')), 120);
begin
  select * into c from public.clans where id = _clan_id for update;
  if not found then raise exception 'clan_not_found'; end if;
  if not public.has_admin_perm('clans:supreme') and not public.is_clan_steward(c.data) then raise exception 'not_allowed'; end if;
  select e into entry from jsonb_array_elements(case when jsonb_typeof(c.data->'guards') = 'array' then c.data->'guards' else '[]'::jsonb end) e
    where e->>'id' = _guard_id limit 1;
  if entry is null then raise exception 'unknown_item'; end if;
  unit_key := case entry->>'type' when 'Tử sĩ' then 'tusi' when 'Ám vệ' then 'amve' when 'Thị vệ' then 'thive' when 'Hộ vệ' then 'hove' end;
  if unit_key is null or target = '' then raise exception 'bad_request'; end if;
  select * into g from public.phh_guard_info(unit_key);
  if _qty is null or _qty < 1 or _qty > (entry->>'count')::integer then raise exception 'bad_amount'; end if;
  left_over := (entry->>'count')::integer - _qty;
  select coalesce(jsonb_agg(case when e.value->>'id' = _guard_id then e.value || jsonb_build_object('count', left_over, 'defensePts', left_over * g.pts) else e.value end order by e.ord)
      filter (where not (e.value->>'id' = _guard_id and left_over = 0)), '[]'::jsonb)
    into guards from jsonb_array_elements(c.data->'guards') with ordinality e(value, ord);
  perform set_config('phh.bank_op', '1', true);
  update public.clans set data = jsonb_set(data, '{guards}', guards) where id = c.id returning * into c;
  if g.placed then
    update public.clans set data = public.phh_clan_add_guard(data, unit_key, _qty, target) where id = c.id returning * into c;
  else
    select * into p from public.profiles where username = lower(target) and approved for update;
    if not found or not public.phh_in_clan(c.data, p.username) then raise exception 'unknown_recipient'; end if;
    update public.profiles set data = public.phh_add_guard(data, unit_key, _qty) where id = p.id returning * into p;
  end if;
  perform set_config('phh.bank_op', '', true);
  return jsonb_build_object('clan', public.phh_clan_payload(c))
    || case when p.id = auth.uid() then jsonb_build_object('profile', public.phh_profile_payload(p)) else '{}'::jsonb end;
end;
$function$;

-- ---------- Đoạn Huyền Cục ----------
CREATE FUNCTION public.phh_add_assassin(_data jsonb, _unit text, _qty integer)
 RETURNS jsonb LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$
  select jsonb_set(coalesce(_data, '{}'::jsonb), '{assassins}',
    coalesce(case when jsonb_typeof(_data->'assassins') = 'object' then _data->'assassins' end, '{}'::jsonb)
      || jsonb_build_object(_unit, coalesce((_data->'assassins'->>_unit)::numeric, 0) + _qty))
$function$;

CREATE FUNCTION public.phh_assassin_orders(_data jsonb)
 RETURNS jsonb LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$ select case when jsonb_typeof(_data->'assassinOrders') = 'array' then _data->'assassinOrders' else '[]'::jsonb end $function$;

CREATE FUNCTION public.phh_main_route(_id uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$ select exists (select 1 from public.profiles p where p.id = _id and p.approved and not p.suspended and p.data->>'route' = 'Chính tuyến') $function$;

-- One wallet line in HB or HK.
CREATE FUNCTION public.phh_money(_data jsonb, _key text, _delta numeric, _category text, _reason text)
 RETURNS jsonb LANGUAGE sql VOLATILE SET search_path TO 'public'
AS $function$
  select public.bank_wallet_apply(_data, _key, _delta, jsonb_build_object('id', public.bank_tx_id('ptx'), 'time', public.bank_now(),
    'currency', case _key when 'cd' then 'CĐ' else upper(_key) end, 'amount', _delta, 'category', _category, 'reason', _reason))
$function$;

-- Only the player pays. The top rank is held until staff accept the reason, and refunded when they do not.
CREATE FUNCTION public.dhc_hire(_unit text, _qty integer, _reason text)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  prices constant jsonb := '{"a1":["Thích khách phổ thông",30,200],"a2":["Sát thủ được huấn luyện",55,300],"a3":["Sát thủ tinh nhuệ",95,500],"a4":["Sát thủ hàng đầu",145,700],"a5":["Thủ lĩnh sát thủ",210,1000],"a6":["Ám tử Huyền Cục",320,1500]}';
  item jsonb := prices->_unit;
  p public.profiles;
  doc jsonb;
  orders jsonb;
  hk numeric;
  hb numeric;
  label text;
begin
  if not public.is_active_player() then raise exception 'not_allowed'; end if;
  if not public.phh_main_route(auth.uid()) then raise exception 'main_route_only'; end if;
  if item is null then raise exception 'unknown_item'; end if;
  if _qty is null or _qty < 1 or _qty > 99 then raise exception 'bad_amount'; end if;
  select * into p from public.profiles where id = auth.uid() for update;
  doc := p.data;
  orders := public.phh_assassin_orders(doc);
  if _unit = 'a6' then
    if trim(coalesce(_reason, '')) = '' then raise exception 'reason_required'; end if;
    if _qty <> 1 or coalesce((doc->'assassins'->>'a6')::numeric, 0) > 0
      or exists (select 1 from jsonb_array_elements(orders) o where o->>'status' = 'Chờ QTV duyệt') then raise exception 'top_assassin_limit'; end if;
  end if;
  hk := (item->>1)::numeric * _qty;
  hb := (item->>2)::numeric * _qty;
  if coalesce((doc->'assets'->>'hk')::numeric, 0) < hk or coalesce((doc->'assets'->>'hb')::numeric, 0) < hb then raise exception 'insufficient_funds'; end if;
  label := 'Thuê ' || (item->>0) || ' × ' || _qty;
  doc := public.phh_money(doc, 'hk', -hk, 'Đoạn Huyền Cục', label);
  doc := public.phh_money(doc, 'hb', -hb, 'Đoạn Huyền Cục', label);
  if _unit <> 'a6' then doc := public.phh_add_assassin(doc, _unit, _qty); end if;
  doc := jsonb_set(doc, '{assassinOrders}', jsonb_build_array(jsonb_build_object('id', public.bank_tx_id('dhc'), 'time', public.bank_now(), 'unit', _unit, 'name', item->>0,
    'qty', _qty, 'hk', hk, 'hb', hb, 'reason', left(trim(coalesce(_reason, '')), 500),
    'status', case when _unit = 'a6' then 'Chờ QTV duyệt' else 'Đã thuê' end)) || orders);
  perform set_config('phh.bank_op', '1', true);
  update public.profiles set data = doc where id = p.id returning * into p;
  perform set_config('phh.bank_op', '', true);
  return jsonb_build_object('profile', public.phh_profile_payload(p));
end;
$function$;

CREATE FUNCTION public.dhc_transfer(_username text, _unit text, _qty integer)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  me public.profiles;
  other public.profiles;
  note jsonb;
begin
  if not public.is_active_player() then raise exception 'not_allowed'; end if;
  if not public.phh_main_route(auth.uid()) then raise exception 'main_route_only'; end if;
  if _unit is null or _unit !~ '^a[1-6]$' then raise exception 'unknown_item'; end if;
  if _qty is null or _qty < 1 or _qty > 99 then raise exception 'bad_amount'; end if;
  -- Both rows in id order, so two transfers in opposite directions cannot wait on each other.
  perform 1 from public.profiles where id = auth.uid() or username = lower(trim(_username)) order by id for update;
  select * into me from public.profiles where id = auth.uid();
  select * into other from public.profiles where username = lower(trim(_username));
  if not found or other.id = me.id or not public.phh_main_route(other.id) then raise exception 'unknown_recipient'; end if;
  if coalesce((me.data->'assassins'->>_unit)::numeric, 0) < _qty then raise exception 'item_not_in_bag'; end if;
  if _unit = 'a6' and coalesce((other.data->'assassins'->>'a6')::numeric, 0) > 0 then raise exception 'top_assassin_limit'; end if;
  note := jsonb_build_object('id', public.bank_tx_id('dhc'), 'time', public.bank_now(), 'unit', _unit, 'qty', _qty, 'hk', 0, 'hb', 0, 'reason', '');
  perform set_config('phh.bank_op', '1', true);
  update public.profiles set data = public.phh_add_assassin(data, _unit, _qty) || jsonb_build_object('assassinOrders',
      jsonb_build_array(note || jsonb_build_object('status', 'Nhận từ ' || me.username)) || public.phh_assassin_orders(data)) where id = other.id;
  update public.profiles set data = public.phh_add_assassin(data, _unit, -_qty) || jsonb_build_object('assassinOrders',
      jsonb_build_array(note || jsonb_build_object('status', 'Chuyển cho ' || other.username)) || public.phh_assassin_orders(data)) where id = me.id returning * into me;
  perform set_config('phh.bank_op', '', true);
  return jsonb_build_object('profile', public.phh_profile_payload(me));
end;
$function$;

-- Staff: what each player holds and the requests waiting for an answer.
CREATE FUNCTION public.dhc_board()
 RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if auth.uid() is null or not public.has_any_admin_perm(array['mtad:read', 'mtad:orders']) then raise exception 'not_allowed'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('username', p.username, 'identity', coalesce(p.data->>'identity', ''),
      'assassins', coalesce(p.data->'assassins', '{}'::jsonb),
      'pending', coalesce((select jsonb_agg(o) from jsonb_array_elements(public.phh_assassin_orders(p.data)) o where o->>'status' = 'Chờ QTV duyệt'), '[]'::jsonb)) order by p.username)
    from public.profiles p where p.data ? 'assassinOrders'), '[]'::jsonb);
end;
$function$;

CREATE FUNCTION public.dhc_decide(_username text, _order_id text, _approve boolean)
 RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  p public.profiles;
  o jsonb;
  doc jsonb;
begin
  if auth.uid() is null or not public.has_admin_perm('mtad:orders') then raise exception 'not_allowed'; end if;
  select * into p from public.profiles where username = lower(trim(_username)) for update;
  if not found then raise exception 'unknown_recipient'; end if;
  select e into o from jsonb_array_elements(public.phh_assassin_orders(p.data)) e where e->>'id' = _order_id and e->>'status' = 'Chờ QTV duyệt';
  if o is null then raise exception 'order_not_pending'; end if;
  doc := p.data;
  if coalesce(_approve, false) then doc := public.phh_add_assassin(doc, o->>'unit', (o->>'qty')::integer);
  else
    doc := public.phh_money(doc, 'hk', (o->>'hk')::numeric, 'Đoạn Huyền Cục', 'Hoàn tiền: QTV từ chối ' || (o->>'name'));
    doc := public.phh_money(doc, 'hb', (o->>'hb')::numeric, 'Đoạn Huyền Cục', 'Hoàn tiền: QTV từ chối ' || (o->>'name'));
  end if;
  doc := jsonb_set(doc, '{assassinOrders}', (select jsonb_agg(case when e.value->>'id' = _order_id
      then e.value || jsonb_build_object('status', case when _approve then 'QTV đã duyệt' else 'QTV từ chối, đã hoàn tiền' end) else e.value end order by e.ord)
    from jsonb_array_elements(doc->'assassinOrders') with ordinality e(value, ord)));
  perform set_config('phh.bank_op', '1', true);
  update public.profiles set data = doc where id = p.id;
  perform set_config('phh.bank_op', '', true);
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object('module', 'Minh Tranh', 'action', case when _approve then 'Duyệt Ám tử' else 'Từ chối Ám tử' end, 'detail', p.username)));
  return true;
end;
$function$;

-- Staff take away the assassins a player sent out.
CREATE FUNCTION public.dhc_use(_username text, _unit text, _qty integer)
 RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare p public.profiles;
begin
  if auth.uid() is null or not public.has_admin_perm('mtad:orders') then raise exception 'not_allowed'; end if;
  if _unit is null or _unit !~ '^a[1-6]$' then raise exception 'unknown_item'; end if;
  select * into p from public.profiles where username = lower(trim(_username)) for update;
  if not found then raise exception 'unknown_recipient'; end if;
  if _qty is null or _qty < 1 or coalesce((p.data->'assassins'->>_unit)::numeric, 0) < _qty then raise exception 'bad_amount'; end if;
  perform set_config('phh.bank_op', '1', true);
  update public.profiles set data = public.phh_add_assassin(data, _unit, -_qty) where id = p.id;
  perform set_config('phh.bank_op', '', true);
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object('module', 'Minh Tranh', 'action', 'Trừ sát thủ đã dùng', 'detail', p.username || ': ' || _unit || ' × ' || _qty)));
  return true;
end;
$function$;

-- ---------- Công đức ----------
CREATE FUNCTION public.phh_merit_steps(_clan boolean)
 RETURNS jsonb LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$
  select case when _clan then '[{"at":800,"hb":1000,"spins":1},{"at":1500,"hk":30,"tieuhung":1},{"at":2300,"hb":2500,"tokens":3,"spins":2},{"at":3200,"hk":50,"daihung":1,"quynhan1":1},{"at":4200,"daihung":2,"thive":5,"hk":80,"spins":2},{"at":5200,"tieuhung":3,"quynhan2":1,"amve":2},{"at":6300,"hk":100,"hb":5000,"spins":3,"tusi":1},{"at":7500,"daihung":2,"hk":150,"hb":8000,"quynhan3":1}]'::jsonb
  else '[{"at":250,"spins":2,"hb":300},{"at":500,"spins":3,"hk":20},{"at":800,"tieuhung":1,"hb":500},{"at":1100,"spins":4,"hk":35,"tokens":1},{"at":1400,"quynhan1":1,"hb":1000},{"at":1750,"daihung":1,"hk":50,"amve":1},{"at":2100,"quynhan2":1,"spins":5,"tusi":1},{"at":2500,"quynhan3":1,"hk":100,"amve":2}]'::jsonb end
$function$;

CREATE FUNCTION public.phh_add_voucher(_data jsonb, _kind text, _qty integer)
 RETURNS jsonb LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$
  select jsonb_set(coalesce(_data, '{}'::jsonb), '{vouchers}',
    coalesce(case when jsonb_typeof(_data->'vouchers') = 'object' then _data->'vouchers' end, '{}'::jsonb)
      || jsonb_build_object(_kind, coalesce((_data->'vouchers'->>_kind)::numeric, 0) + _qty))
$function$;

CREATE FUNCTION public.phh_add_spins(_data jsonb, _qty numeric)
 RETURNS jsonb LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$
  select jsonb_set(coalesce(_data, '{}'::jsonb), '{assets}', coalesce(case when jsonb_typeof(_data->'assets') = 'object' then _data->'assets' end, '{}'::jsonb)
    || jsonb_build_object('spins', coalesce((_data->'assets'->>'spins')::numeric, 0) + _qty))
$function$;

-- The Mật Vọng record with extra orders in it.
CREATE FUNCTION public.phh_add_tokens(_extras jsonb, _qty integer)
 RETURNS jsonb LANGUAGE plpgsql STABLE SET search_path TO 'public'
AS $function$
declare mv jsonb := public.phh_matvong_normalize(_extras->'matvong');
begin
  return jsonb_set(coalesce(_extras, '{}'::jsonb), '{matvong}',
    jsonb_set(mv, '{tokens}', to_jsonb(least(999, coalesce((mv->>'tokens')::integer, 0) + _qty))));
end;
$function$;

-- Pays every personal merit step reached and not yet paid.
CREATE FUNCTION public.cgc_claim_merit()
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  p public.profiles;
  doc jsonb;
  ext jsonb;
  step jsonb;
  claimed jsonb;
  k text;
  paid integer := 0;
begin
  if not public.is_active_player() then raise exception 'not_allowed'; end if;
  select * into p from public.profiles where id = auth.uid() for update;
  doc := p.data;
  ext := p.extras;
  claimed := case when jsonb_typeof(doc->'meritClaims') = 'array' then doc->'meritClaims' else '[]'::jsonb end;
  for step in select value from jsonb_array_elements(public.phh_merit_steps(false)) loop
    continue when claimed @> jsonb_build_array(step->'at') or coalesce((doc->'assets'->>'cd')::numeric, 0) < (step->>'at')::numeric;
    foreach k in array array['hb', 'hk'] loop
      if step ? k then doc := public.phh_money(doc, k, (step->>k)::numeric, 'Mốc công đức', 'Thưởng mốc ' || (step->>'at') || ' công đức'); end if;
    end loop;
    if step ? 'spins' then doc := public.phh_add_spins(doc, (step->>'spins')::numeric); end if;
    foreach k in array array['amve', 'tusi'] loop
      if step ? k then doc := public.phh_add_guard(doc, k, (step->>k)::integer); end if;
    end loop;
    foreach k in array array['tieuhung', 'daihung', 'quynhan1', 'quynhan2', 'quynhan3'] loop
      if step ? k then doc := public.phh_add_voucher(doc, k, (step->>k)::integer); end if;
    end loop;
    if step ? 'tokens' then ext := public.phh_add_tokens(ext, (step->>'tokens')::integer); end if;
    claimed := claimed || jsonb_build_array(step->'at');
    paid := paid + 1;
  end loop;
  if paid = 0 then raise exception 'no_merit_step'; end if;
  perform set_config('phh.bank_op', '1', true);
  perform set_config('phh.matvong_op', '1', true);
  update public.profiles set data = jsonb_set(doc, '{meritClaims}', claimed), extras = ext where id = p.id returning * into p;
  perform set_config('phh.bank_op', '', true);
  perform set_config('phh.matvong_op', '', true);
  return jsonb_build_object('profile', public.phh_profile_payload(p));
end;
$function$;

-- Pays the clan's merit steps into the clan; every member gets the spins.
CREATE FUNCTION public.clan_claim_merit(_clan_id text)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  c public.clans;
  p public.profiles;
  doc jsonb;
  step jsonb;
  claimed jsonb;
  k text;
  spins numeric := 0;
  paid integer := 0;
begin
  select * into c from public.clans where id = _clan_id for update;
  if not found then raise exception 'clan_not_found'; end if;
  if not public.has_admin_perm('clans:supreme') and not public.is_clan_manager(c.data) then raise exception 'not_allowed'; end if;
  doc := c.data;
  claimed := case when jsonb_typeof(doc->'meritClaims') = 'array' then doc->'meritClaims' else '[]'::jsonb end;
  for step in select value from jsonb_array_elements(public.phh_merit_steps(true)) loop
    continue when claimed @> jsonb_build_array(step->'at') or coalesce((doc->>'merit')::numeric, 0) < (step->>'at')::numeric;
    if step ? 'hb' then
      doc := jsonb_set(doc, '{balanceHB}', to_jsonb(coalesce((doc->>'balanceHB')::numeric, 0) + (step->>'hb')::numeric));
      doc := jsonb_set(doc, '{transactions}', jsonb_build_array(jsonb_build_object('id', public.bank_tx_id('tx'), 'time', public.bank_now(), 'type', 'add', 'amount', (step->>'hb')::numeric,
        'balanceAfter', (doc->>'balanceHB')::numeric, 'actor', 'Chính Giác Cung', 'note', 'Thưởng mốc ' || (step->>'at') || ' công đức gia tộc'))
        || case when jsonb_typeof(doc->'transactions') = 'array' then doc->'transactions' else '[]'::jsonb end);
    end if;
    if step ? 'hk' then doc := jsonb_set(doc, '{balanceHK}', to_jsonb(coalesce((doc->>'balanceHK')::numeric, 0) + (step->>'hk')::numeric)); end if;
    spins := spins + coalesce((step->>'spins')::numeric, 0);
    foreach k in array array['thive', 'amve', 'tusi'] loop
      if step ? k then doc := public.phh_clan_add_guard(doc, k, (step->>k)::integer, null); end if;
    end loop;
    foreach k in array array['tieuhung', 'daihung', 'quynhan1', 'quynhan2', 'quynhan3', 'tokens'] loop
      if step ? k then doc := public.phh_add_voucher(doc, k, (step->>k)::integer); end if;
    end loop;
    claimed := claimed || jsonb_build_array(step->'at');
    paid := paid + 1;
  end loop;
  if paid = 0 then raise exception 'no_merit_step'; end if;
  perform set_config('phh.bank_op', '1', true);
  update public.clans set data = jsonb_set(doc, '{meritClaims}', claimed) where id = c.id returning * into c;
  if spins > 0 then
    update public.profiles q set data = public.phh_add_spins(q.data, spins)
     where q.id in (select x.id from public.profiles x where x.approved and public.phh_in_clan(c.data, x.username) order by x.id for update);
  end if;
  perform set_config('phh.bank_op', '', true);
  select * into p from public.profiles where id = auth.uid();
  return jsonb_build_object('clan', public.phh_clan_payload(c), 'profile', public.phh_profile_payload(p));
end;
$function$;

-- A manager passes one of the clan's vouchers (or orders) to a member.
CREATE FUNCTION public.clan_voucher_give(_clan_id text, _kind text, _username text)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  c public.clans;
  p public.profiles;
begin
  select * into c from public.clans where id = _clan_id for update;
  if not found then raise exception 'clan_not_found'; end if;
  if not public.has_admin_perm('clans:supreme') and not public.is_clan_manager(c.data) and not public.is_clan_steward(c.data) then raise exception 'not_allowed'; end if;
  if _kind is null or _kind not in ('tieuhung', 'daihung', 'quynhan1', 'quynhan2', 'quynhan3', 'tokens') then raise exception 'bad_request'; end if;
  if coalesce((c.data->'vouchers'->>_kind)::numeric, 0) < 1 then raise exception 'item_not_in_bag'; end if;
  select * into p from public.profiles where username = lower(trim(_username)) and approved for update;
  if not found or not public.phh_in_clan(c.data, p.username) then raise exception 'unknown_recipient'; end if;
  perform set_config('phh.bank_op', '1', true);
  perform set_config('phh.matvong_op', '1', true);
  update public.clans set data = public.phh_add_voucher(data, _kind, -1) where id = c.id returning * into c;
  if _kind = 'tokens' then
    update public.profiles set extras = public.phh_add_tokens(extras, 1) where id = p.id returning * into p;
  else
    update public.profiles set data = public.phh_add_voucher(data, _kind, 1) where id = p.id returning * into p;
  end if;
  perform set_config('phh.bank_op', '', true);
  perform set_config('phh.matvong_op', '', true);
  return jsonb_build_object('clan', public.phh_clan_payload(c))
    || case when p.id = auth.uid() then jsonb_build_object('profile', public.phh_profile_payload(p)) else '{}'::jsonb end;
end;
$function$;

-- Staff: the real accounts behind Chính Giác Cung.
CREATE FUNCTION public.cgc_roster()
 RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if auth.uid() is null or not public.has_any_admin_perm(array['cgc:offering', 'cgc:wheel', 'cgc:merit']) then raise exception 'not_allowed'; end if;
  return jsonb_build_object('players', coalesce((select jsonb_agg(jsonb_build_object('username', p.username, 'identity', coalesce(p.data->>'identity', ''), 'faction', coalesce(p.data->>'faction', ''),
        'spins', coalesce((p.data->'assets'->>'spins')::numeric, 0), 'cd', coalesce((p.data->'assets'->>'cd')::numeric, 0), 'unlocked', coalesce((p.data->>'riteUnlocked')::boolean, false),
        'rites', (select count(*) from jsonb_object_keys(public.bank_week(p.data)->'rites')), 'vouchers', coalesce(p.data->'vouchers', '{}'::jsonb)) order by p.username)
      from public.profiles p where p.approved and not public.phh_is_auto_username(p.username)), '[]'::jsonb),
    'clans', coalesce((select jsonb_agg(jsonb_build_object('id', c.id, 'name', coalesce(c.data->>'name', c.id), 'merit', coalesce((c.data->>'merit')::numeric, 0)) order by c.data->>'name', c.id) from public.clans c), '[]'::jsonb));
end;
$function$;

CREATE FUNCTION public.cgc_set_rite(_username text, _open boolean)
 RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if auth.uid() is null or not public.has_admin_perm('cgc:offering') then raise exception 'not_allowed'; end if;
  perform set_config('phh.bank_op', '1', true);
  update public.profiles set data = jsonb_set(coalesce(data, '{}'::jsonb), '{riteUnlocked}', to_jsonb(coalesce(_open, false))) where username = lower(trim(_username));
  if not found then raise exception 'unknown_recipient'; end if;
  perform set_config('phh.bank_op', '', true);
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object('module', 'Chính Giác Cung', 'action', case when _open then 'Mở khóa dâng hương' else 'Khóa dâng hương' end, 'detail', lower(trim(_username)))));
  return true;
end;
$function$;

-- Adds or takes merit earned in the group, for one player or a whole clan; never below zero.
CREATE FUNCTION public.cgc_adjust_merit(_clan boolean, _target text, _delta integer, _note text)
 RETURNS numeric LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  now_cd numeric;
  delta numeric;
begin
  if auth.uid() is null or not public.has_admin_perm('cgc:merit') then raise exception 'not_allowed'; end if;
  if _delta is null or _delta = 0 or abs(_delta) > 5000 then raise exception 'bad_amount'; end if;
  perform set_config('phh.bank_op', '1', true);
  if coalesce(_clan, false) then
    select coalesce((data->>'merit')::numeric, 0) into now_cd from public.clans where id = _target for update;
    if not found then raise exception 'clan_not_found'; end if;
    delta := greatest(_delta, -now_cd);
    update public.clans set data = jsonb_set(data, '{merit}', to_jsonb(now_cd + delta)) where id = _target;
  else
    select coalesce((data->'assets'->>'cd')::numeric, 0) into now_cd from public.profiles where username = lower(trim(_target)) for update;
    if not found then raise exception 'unknown_recipient'; end if;
    delta := greatest(_delta, -now_cd);
    update public.profiles set data = public.phh_money(data, 'cd', delta, 'Công đức', coalesce(nullif(left(trim(_note), 200), ''), 'QTV điều chỉnh công đức'))
     where username = lower(trim(_target));
  end if;
  perform set_config('phh.bank_op', '', true);
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object('module', 'Chính Giác Cung', 'action', 'Điều chỉnh công đức', 'detail', _target || ': ' || delta)));
  return now_cd + delta;
end;
$function$;

CREATE FUNCTION public.cgc_use_voucher(_username text, _kind text)
 RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if auth.uid() is null or not public.has_admin_perm('cgc:merit') then raise exception 'not_allowed'; end if;
  perform set_config('phh.bank_op', '1', true);
  update public.profiles set data = public.phh_add_voucher(data, _kind, -1) where username = lower(trim(_username)) and coalesce((data->'vouchers'->>_kind)::numeric, 0) >= 1;
  if not found then raise exception 'item_not_in_bag'; end if;
  perform set_config('phh.bank_op', '', true);
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object('module', 'Chính Giác Cung', 'action', 'Dùng phúc phần', 'detail', lower(trim(_username)) || ': ' || _kind)));
  return true;
end;
$function$;

-- ---------- Tin đồn và suy luận ----------
-- Scores one case file and pays its reward in the same step, once.
CREATE FUNCTION public.matvong_score_case(_id text, _score numeric, _valid boolean, _note text)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  doc jsonb;
  ver integer;
  item jsonb;
  reward integer;
begin
  if auth.uid() is null or not public.has_admin_perm('matvong:deduction') then raise exception 'not_allowed'; end if;
  if _score is null or _score < 0 or _score > 10 then raise exception 'bad_amount'; end if;
  select e into item from public.site_states s, jsonb_array_elements(case when jsonb_typeof(s.data->'deductions') = 'array' then s.data->'deductions' else '[]'::jsonb end) e
    where s.key = 'admin_state' and e->>'id' = _id;
  if item is null then raise exception 'unknown_target'; end if;
  -- The wallet first, then the shared document, as every player operation does.
  perform 1 from public.profiles where id::text = item->>'userId' for update;
  select data, version into doc, ver from public.site_states where key = 'admin_state' for update;
  select e into item from jsonb_array_elements(doc->'deductions') e where e->>'id' = _id;
  if item is null or item->>'status' is distinct from 'Chờ xác nhận' then raise exception 'already_scored'; end if;
  reward := case when not coalesce(_valid, false) or _score < 5 then 0 when _score < 6 then 35 when _score < 7 then 50 when _score < 8 then 70 when _score < 9 then 100 when _score < 10 then 200 else 300 end;
  if reward > 0 and item ? 'userId' then
    perform set_config('phh.bank_op', '1', true);
    update public.profiles set data = public.phh_money(data, 'hk', reward, 'Xác nhận suy luận', (item->>'title') || ' (' || _score || '/10)') where id::text = item->>'userId';
    perform set_config('phh.bank_op', '', true);
  end if;
  doc := jsonb_set(doc, '{deductions}', (select jsonb_agg(case when e.value->>'id' = _id then e.value || jsonb_build_object('score', _score, 'rewardHK', reward, 'validClue', coalesce(_valid, false),
      'verdict', left(trim(coalesce(_note, '')), 500), 'status', case when not coalesce(_valid, false) then 'Đã hủy' when reward > 0 then 'Đã thưởng' else 'Không đạt' end) else e.value end order by e.ord)
    from jsonb_array_elements(doc->'deductions') with ordinality e(value, ord)));
  perform set_config('phh.cgc_op', '1', true);
  update public.site_states set data = doc where key = 'admin_state' returning data, version into doc, ver;
  perform set_config('phh.cgc_op', '', true);
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object('module', 'Mật Vọng', 'action', 'Chấm suy luận', 'detail', (item->>'author') || ': ' || _score || 'đ, ' || reward || ' HK')));
  return jsonb_build_object('ok', reward > 0, 'result', reward::text, 'admin_state', jsonb_build_object('data', doc, 'version', ver));
end;
$function$;

-- ---------- Lịch bài chính tuyến ----------
CREATE TABLE public.phh_scenes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  place text NOT NULL,
  place_key text NOT NULL,
  starts_at timestamptz NOT NULL,
  ends_at timestamptz NOT NULL,
  note text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (ends_at > starts_at)
);
REVOKE ALL ON public.phh_scenes FROM anon, authenticated;
GRANT ALL ON public.phh_scenes TO service_role;
ALTER TABLE public.phh_scenes ENABLE ROW LEVEL SECURITY;
CREATE INDEX phh_scenes_ends_idx ON public.phh_scenes (ends_at);
CREATE INDEX phh_scenes_user_idx ON public.phh_scenes (user_id);
COMMENT ON TABLE public.phh_scenes IS 'Đăng ký giờ và địa điểm bài chính tuyến; chỉ đọc và ghi qua các hàm scene_*.';

CREATE FUNCTION public.scene_list()
 RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if not (public.is_active_player() or public.is_admin_member()) then raise exception 'not_allowed'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'who', coalesce(nullif(trim(p.data->>'identity'), ''), p.username), 'place', s.place,
      'start', s.starts_at, 'end', s.ends_at, 'note', s.note, 'mine', s.user_id = auth.uid()) order by s.starts_at, s.id)
    from public.phh_scenes s join public.profiles p on p.id = s.user_id where s.ends_at > now() - interval '2 days'), '[]'::jsonb);
end;
$function$;

-- One place holds one scene at a time, and a character is in one scene at a time.
CREATE FUNCTION public.scene_register(_place text, _start timestamptz, _hours numeric, _note text)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  key text := lower(regexp_replace(normalize(trim(coalesce(_place, '')), NFC), '\s+', ' ', 'g'));
  finish timestamptz;
begin
  if not (public.is_active_player() or public.is_admin_member()) then raise exception 'not_allowed'; end if;
  if not public.is_admin_member() and not public.phh_main_route(auth.uid()) then raise exception 'main_route_only'; end if;
  if length(key) < 3 or length(key) > 120 or length(coalesce(_note, '')) > 300 then raise exception 'bad_entry'; end if;
  if _start is null or _hours is null or _hours < 0.5 or _hours > 3 then raise exception 'scene_too_long'; end if;
  if _start < now() - interval '3 hours' or _start > now() + interval '30 days' then raise exception 'scene_bad_time'; end if;
  finish := _start + _hours * interval '1 hour';
  perform pg_advisory_xact_lock(hashtext('phh_scenes'));
  if exists (select 1 from public.phh_scenes s where s.user_id = auth.uid() and s.starts_at < finish and s.ends_at > _start) then raise exception 'scene_self_overlap'; end if;
  if exists (select 1 from public.phh_scenes s where s.place_key = key and s.starts_at < finish and s.ends_at > _start) then raise exception 'scene_taken'; end if;
  insert into public.phh_scenes (user_id, place, place_key, starts_at, ends_at, note)
    values (auth.uid(), regexp_replace(trim(_place), '\s+', ' ', 'g'), key, _start, finish, trim(coalesce(_note, '')));
  return public.scene_list();
end;
$function$;

CREATE FUNCTION public.scene_cancel(_id uuid)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  delete from public.phh_scenes s where s.id = _id and ((s.user_id = auth.uid() and public.is_active_player()) or public.has_admin_perm('mod:posts'));
  if not found then raise exception 'not_allowed'; end if;
  return public.scene_list();
end;
$function$;

-- ---------- Existing rules, changed ----------
CREATE OR REPLACE FUNCTION public.clans_before_update()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  open_keys text[] := array['deeds', 'gifts'];
  merged jsonb;
  new_a jsonb;
  a_name text;
begin
  new.id := old.id;
  new.created_at := old.created_at;
  if auth.uid() is not null and not public.has_admin_perm('clans:supreme')
     and coalesce(current_setting('phh.bank_op', true), '') <> '1' then
    if not public.is_clan_manager(old.data) then raise exception 'not_allowed'; end if;
    merged := old.data || public.bank_pick(new.data, open_keys);
    if public.is_clan_head(old.data) and jsonb_typeof(new.data) = 'object' and new.data ? 'managerA' then
      new_a := new.data->'managerA';
      if jsonb_typeof(new_a) = 'null' then
        merged := merged || jsonb_build_object('managerA', 'null'::jsonb);
      elsif jsonb_typeof(new_a) = 'object' then
        a_name := lower(trim(coalesce(new_a->>'name', '')));
        -- Manager A is tied to an existing account's username, never to a display name.
        if a_name <> ''
          and a_name is distinct from lower(old.data->'head'->>'name')
          and exists (select 1 from public.profiles p where p.username = a_name) then
          merged := merged || jsonb_build_object('managerA',
            jsonb_build_object('id', coalesce(new_a->>'id', ''), 'name', a_name));
        end if;
      end if;
    end if;
    new.data := merged;
  end if;
  new.version := old.version + 1;
  new.updated_at := now();
  return new;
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
  guarded text[] := array['assets', 'transactions', 'trapLe', 'protection', 'weekly', 'starterGiven', 'stipendWeek', 'assassins', 'assassinOrders', 'vouchers', 'meritClaims', 'riteUnlocked'];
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
       set data = public.phh_order_status(public.bank_wallet_apply(data, 'hk', -(goods->>'hk')::numeric, jsonb_build_object(
         'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HK', 'amount', -(goods->>'hk')::numeric,
         'category', 'Trường Canh Lệnh', 'reason', coalesce(inv->>'item', ''))), goods->>'orderId', 'Đã thanh toán, chờ gia chủ giao')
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
  -- Bought for the clan: the guards wait in the clan until its head hands them out.
  if goods is not null then
    update public.clans set data = public.phh_clan_add_guard(data, goods->>'unit', (goods->>'qty')::integer, null) where id = _clan_id returning * into c;
  end if;
  perform set_config('phh.bank_op', '', true);

  result := jsonb_build_object('clan', jsonb_build_object('id', c.id, 'data', c.data, 'version', c.version));
  if (kind = 'withdraw' or goods is not null) and rp.id = uid then
    result := result || jsonb_build_object('profile', jsonb_build_object('id', rp.id, 'username', rp.username, 'data', rp.data,
      'suspended', rp.suspended, 'approved', rp.approved, 'version', rp.version));
  end if;
  return result;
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
  clan_id text;
  used numeric;
  gain numeric;
  week jsonb;
  day text := to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD');
begin
  if uid is null then raise exception 'not_allowed'; end if;
  if not public.has_admin_perm('players:manage') and not public.is_active_player() then raise exception 'not_allowed'; end if;
  if _action not in ('buy', 'offer', 'remove', 'sell') then raise exception 'bad_action'; end if;
  -- The clan first, then the wallet, as every clan operation does.
  if _action = 'offer' then
    select c.id into clan_id from public.clans c, public.profiles me where me.id = uid and public.phh_in_clan(c.data, me.username) order by c.id limit 1 for update of c;
  end if;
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
      if not coalesce((doc->>'riteUnlocked')::boolean, false) then raise exception 'rite_locked'; end if;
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
  if clan_id is not null and merit > 0 then
    update public.clans set data = jsonb_set(data, '{merit}', to_jsonb(coalesce((data->>'merit')::numeric, 0) + merit)) where id = clan_id;
  end if;
  perform set_config('phh.bank_op', '', true);

  return jsonb_build_object(
    'profile', jsonb_build_object('id', p.id, 'username', p.username, 'data', p.data,
      'suspended', p.suspended, 'approved', p.approved, 'version', p.version));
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
  item := jsonb_build_object('id', 'DD-' || upper(substr(md5(gen_random_uuid()::text), 1, 5)), 'userId', player.id, 'author', coalesce(nullif(trim(player.data->>'identity'), ''), player.username), 'title', trim(_title), 'score', 0, 'rewardHK', 0, 'validClue', valid_clue, 'status', case when valid_clue then 'Chờ xác nhận' else 'Đã hủy' end, 'note', left(case when valid_clue then 'Manh mối: ' || trim(_clues) || ' | ' else '' end || trim(_content), 220), 'content', trim(_content), 'clues', trim(coalesce(_clues, '')), 'createdAt', to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI'));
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
  in_clan boolean;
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
  select p.data->>'faction', exists (select 1 from public.clans c where public.phh_in_clan(c.data, p.username)) into fac, in_clan
    from public.profiles p where p.id = auth.uid() and p.approved and not p.suspended;
  -- Published rumors, without who spread them; the author still sees their own request.
  result := result || jsonb_build_object('rumors', coalesce((
    select jsonb_agg(case when e.value->>'userId' = auth.uid()::text then e.value else e.value - 'author' - 'userId' - 'overstep' end order by e.ord)
      from jsonb_array_elements(case when jsonb_typeof(doc->'rumors') = 'array' then doc->'rumors' else '[]'::jsonb end) with ordinality e(value, ord)
     where e.value->>'userId' = auth.uid()::text or (e.value->>'status' = 'Đã duyệt' and case e.value->>'scope'
         when 'Hậu cung' then fac = 'Hậu cung' when 'Quan trường' then fac = 'Quan lại'
         when 'Thế gia vọng tộc' then coalesce(in_clan, false) or fac = 'Hoàng thất' else true end)), '[]'::jsonb));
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

REVOKE ALL ON FUNCTION public.is_clan_steward(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.is_clan_steward(jsonb) TO service_role;
REVOKE ALL ON FUNCTION public.phh_in_clan(jsonb, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_in_clan(jsonb, text) TO service_role;
REVOKE ALL ON FUNCTION public.phh_guard_info(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_guard_info(text) TO service_role;
REVOKE ALL ON FUNCTION public.phh_clan_add_guard(jsonb, text, integer, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_clan_add_guard(jsonb, text, integer, text) TO service_role;
REVOKE ALL ON FUNCTION public.phh_clan_payload(public.clans) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_clan_payload(public.clans) TO service_role;
REVOKE ALL ON FUNCTION public.clan_guard_assign(text, text, integer, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.clan_guard_assign(text, text, integer, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.phh_add_assassin(jsonb, text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_add_assassin(jsonb, text, integer) TO service_role;
REVOKE ALL ON FUNCTION public.phh_assassin_orders(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_assassin_orders(jsonb) TO service_role;
REVOKE ALL ON FUNCTION public.phh_main_route(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_main_route(uuid) TO service_role;
REVOKE ALL ON FUNCTION public.phh_money(jsonb, text, numeric, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_money(jsonb, text, numeric, text, text) TO service_role;
REVOKE ALL ON FUNCTION public.dhc_hire(text, integer, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.dhc_hire(text, integer, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.dhc_transfer(text, text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.dhc_transfer(text, text, integer) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.dhc_board() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.dhc_board() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.dhc_decide(text, text, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.dhc_decide(text, text, boolean) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.dhc_use(text, text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.dhc_use(text, text, integer) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.phh_merit_steps(boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_merit_steps(boolean) TO service_role;
REVOKE ALL ON FUNCTION public.phh_add_voucher(jsonb, text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_add_voucher(jsonb, text, integer) TO service_role;
REVOKE ALL ON FUNCTION public.phh_add_spins(jsonb, numeric) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_add_spins(jsonb, numeric) TO service_role;
REVOKE ALL ON FUNCTION public.phh_add_tokens(jsonb, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_add_tokens(jsonb, integer) TO service_role;
REVOKE ALL ON FUNCTION public.cgc_claim_merit() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cgc_claim_merit() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.clan_claim_merit(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.clan_claim_merit(text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.clan_voucher_give(text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.clan_voucher_give(text, text, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.cgc_roster() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cgc_roster() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.cgc_set_rite(text, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cgc_set_rite(text, boolean) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.cgc_adjust_merit(boolean, text, integer, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cgc_adjust_merit(boolean, text, integer, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.cgc_use_voucher(text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cgc_use_voucher(text, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.matvong_score_case(text, numeric, boolean, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.matvong_score_case(text, numeric, boolean, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.scene_list() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.scene_list() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.scene_register(text, timestamptz, numeric, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.scene_register(text, timestamptz, numeric, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.scene_cancel(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.scene_cancel(uuid) TO authenticated, service_role;
