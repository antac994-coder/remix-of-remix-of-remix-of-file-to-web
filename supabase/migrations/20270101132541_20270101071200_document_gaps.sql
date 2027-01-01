/*
# Phủ Hách Hòa — document-gap features, part 1/3 (migration 13 of 18)

1. New functions
- `is_clan_steward(_data)`: clan head or a "Chủ mẫu" member; only stewards hand out clan guards.
- `phh_in_clan(_data, _username)`, `phh_guard_info(_unit)`, `phh_clan_add_guard(...)`,
  `phh_clan_payload(_c)`: clan guard helpers.
- `clan_guard_assign(_clan_id, _guard_id, _qty, _target)`: give a guard its master or move a
  placed guard elsewhere.
- Đoạn Huyền Cục (assassin bureau): `phh_add_assassin`, `phh_assassin_orders`, `phh_main_route`,
  `phh_money`, `dhc_hire` (top rank held until staff approve the reason), `dhc_transfer`,
  `dhc_board` (staff overview), `dhc_decide` (approve with refund on refusal), `dhc_use`.

2. Security
- Internal helpers granted to `service_role` only; player/admin functions to
  `authenticated` + `service_role`; everything revoked from PUBLIC/anon.

3. Notes
- Applied verbatim from the project's shipped migration set (part 1 of 3).
*/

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
