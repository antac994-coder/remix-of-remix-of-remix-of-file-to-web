/*
# Phủ Hách Hòa — server rules, part 3/3 (migration 11 of 18)

1. Modified functions
- `roulette_spin_tqtp()`: single-spin prize draw; money/guards/Mật Vọng tokens paid at once,
  quest prizes go to the staff queue (31-slot weighted table).
- `cgc_grant_spins(_username, _delta)`: admin spin grants with logging.
- `bank_week(_data)`: weekly counters (Friday 09:00 reset, shared with Mật Vọng quotas).
- `bank_transfer(_username, _amount, _note)`: player-to-player Hòa Bạc transfer.
- `bank_offering(_action, _name)`: buy/offer/remove/sell ritual offerings with merit and weekly
  quotas (at most 100 merit per rite, two rites a week, 5000 HB weekly sell cap).
- `bank_auto_credit()`: newcomer gift plus weekly stipends from 22/1 (Friday 09:00 cadence).
- `tcl_hire(_unit, _qty, _family, _note)`: guard hiring; family mode creates a 72h clan invoice
  where the player pays the HK part on approval.
- `phh_order_status(_data, _order_id, _status)`: order status helper.
- `bank_clan_decide(_clan_id, _invoice_id, _approve, _note)`: now also settles guard-order
  invoices (charges the requester's HK, adds guards, marks the order paid; expiry after 72h).

2. Roulette settings
- `roulette_spin_tqtp()` recreated (old version dropped); tqtp_weights default refreshed;
  slot index check widened to 0..30.

3. Security
- Explicit REVOKE from PUBLIC/anon/authenticated and GRANT to authenticated + service_role for
  every function created here (helper payload functions revoked from all web roles).

4. Notes
- Applied verbatim from the project's shipped migration set (part 3 of 3).
*/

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
