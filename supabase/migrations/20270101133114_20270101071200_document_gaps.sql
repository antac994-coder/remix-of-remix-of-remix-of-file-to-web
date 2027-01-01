/*
# Phủ Hách Hòa — document-gap features, part 3/3 (migration 13 of 18)

1. Existing rules, replaced with the shipped updated versions
- `clans_before_update`: managers may edit only "deeds"/"gifts"; the head may also set
  manager A, tied to an existing account's username.
- `profiles_before_update`: the guarded field list grows (assassins, assassin orders,
  vouchers, merit claims, rite lock); once approved, "route"/"faction" are staff-owned.
- `bank_clan_decide`: clan purchase invoices get a 72-hour window, a "paid" goods step
  ("Đã thanh toán, chờ gia chủ giao"), and bought guards wait in the clan pool.
- `bank_offering`: offering requires the rite unlocked and also adds merit to the clan.
- `matvong_submit_deduction`: stores "content" and "clues" fields on each deduction.
- `phh_admin_state_view`: rumor visibility follows its scope (Hậu cung → Hậu cung,
  Quan trường → Quan lại, Thế gia vọng tộc → clan member or Hoàng thất).

2. Final grants for every function created or replaced in this migration, matching the
   shipped DO-loop (explicit statements because the runner rejects top-level END blocks).

3. Notes
- Applied verbatim from the project's shipped migration set (part 3 of 3); the split
  across three parts exists only because of the migration runner's size limit.
*/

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

REVOKE ALL ON FUNCTION public.clans_before_update() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.clans_before_update() TO service_role;
REVOKE ALL ON FUNCTION public.profiles_before_update() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.profiles_before_update() TO service_role;
REVOKE ALL ON FUNCTION public.bank_clan_decide(text, text, boolean, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.bank_clan_decide(text, text, boolean, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.bank_offering(text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.bank_offering(text, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.matvong_submit_deduction(text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.matvong_submit_deduction(text, text, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.phh_admin_state_view(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_admin_state_view(jsonb) TO service_role;
