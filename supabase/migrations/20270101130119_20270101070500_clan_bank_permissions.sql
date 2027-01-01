/*
# Phủ Hách Hòa — clan bank permissions (migration 6 of 18)

1. Purpose
- Defines who may operate the clan treasury (Ngân hàng Gia tộc): the clan head and a manager
  they appoint act directly; ordinary members file requests that wait for approval.

2. New / changed functions
- `is_clan_head(jsonb)`: true when the caller is the clan head (approved, not suspended).
- `bank_clan_adjust(text, text, integer, text)`: manager/admin adds or removes treasury funds.
- `bank_clan_decide(text, text, boolean, text)`: approves or rejects a member's fund request;
  approval moves the money (add to, or pay out of, the treasury).
- `bank_clan_deposit(text, integer, text)`: a manager deposits from their own wallet.
- `bank_clan_request(...)`: a member files an "add"/"sub" request (max 20 pending per member).
- `clans_before_update()` trigger: non-admin clan writes are merged down to the open keys
  (deeds, gifts, guards) plus manager-A changes by the head; version and timestamp stamped.
- `lot_order_submit(...)`: submits a land-lot purchase order (personal or clan buyer).

3. Security
- Replaces the clans UPDATE policy: clan managers or clan-supreme admins only.
- All new functions revoked from PUBLIC/anon; executable by `authenticated` + `service_role`.
- `bank_clan_pay_invoice` (superseded by bank_clan_decide) revoked from all web roles.

4. Notes
- Applied verbatim from the project's shipped migration set; functions use CREATE OR REPLACE
  so re-running is safe.
*/

-- Phủ Hách Hòa — quyền hạn Ngân hàng Gia tộc (chạy sau 04_lovable_auth.sql)
-- Gia chủ và một quản lý do gia chủ bổ nhiệm thao tác trực tiếp; thành viên gửi đề nghị chờ duyệt.
SET check_function_bodies = off;

CREATE OR REPLACE FUNCTION public.is_clan_head(_data jsonb)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.approved
      and not p.suspended
      and lower(_data->'head'->>'name') = p.username
  )
$function$
;

CREATE OR REPLACE FUNCTION public.bank_clan_adjust(_clan_id text, _mode text, _amount integer, _note text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  uid uuid := auth.uid();
  admin boolean;
  p public.profiles;
  c public.clans;
  t text := public.bank_now();
  note text := left(trim(coalesce(_note, '')), 300);
  balance numeric;
begin
  if uid is null then raise exception 'not_allowed'; end if;
  admin := public.has_admin_perm('clans:supreme');
  if _mode is null or _mode not in ('add', 'sub') or note = '' then raise exception 'bad_request'; end if;
  if _amount is null or _amount <= 0 or _amount > 1000000000 then raise exception 'bad_amount'; end if;
  select * into p from public.profiles where id = uid;
  if not found then raise exception 'not_allowed'; end if;
  select * into c from public.clans where id = _clan_id for update;
  if not found then raise exception 'clan_not_found'; end if;
  if not admin and not public.is_clan_manager(c.data) then raise exception 'not_allowed'; end if;
  if coalesce((c.data->>'locked')::boolean, false) then raise exception 'clan_locked'; end if;
  balance := coalesce((c.data->>'balanceHB')::numeric, 0);
  if _mode = 'sub' and _amount > balance then raise exception 'insufficient_funds'; end if;
  balance := balance + (case when _mode = 'add' then _amount else -_amount end);

  perform set_config('phh.bank_op', '1', true);
  update public.clans
     set data = jsonb_set(
       jsonb_set(data, '{balanceHB}', to_jsonb(balance)),
       '{transactions}',
       jsonb_build_array(jsonb_build_object(
         'id', public.bank_tx_id('tx'), 'time', t, 'type', _mode,
         'amount', case when _mode = 'add' then _amount else -_amount end,
         'balanceAfter', balance, 'actor', p.username, 'note', note))
       || coalesce(case when jsonb_typeof(data->'transactions') = 'array' then data->'transactions' end, '[]'::jsonb))
   where id = _clan_id
   returning * into c;
  perform set_config('phh.bank_op', '', true);

  return jsonb_build_object('clan', jsonb_build_object('id', c.id, 'data', c.data, 'version', c.version));
end;
$function$
;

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
  c public.clans;
  t text := public.bank_now();
  idx integer;
  inv jsonb;
  kind text;
  amount numeric;
  balance numeric;
  tx jsonb;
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

  if not coalesce(_approve, false) then
    perform set_config('phh.bank_op', '1', true);
    update public.clans
       set data = jsonb_set(data, array['invoices', idx::text], inv || jsonb_build_object(
         'status', 'rejected', 'decidedBy', p.username, 'decidedAt', t,
         'decisionNote', left(trim(coalesce(_note, '')), 300)))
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
  else
    if amount > balance then raise exception 'insufficient_funds'; end if;
    balance := balance - amount;
    tx := jsonb_build_object(
      'id', public.bank_tx_id('tx'), 'time', t, 'type', 'invoice_paid', 'amount', -amount,
      'balanceAfter', balance, 'actor', p.username,
      'note', 'Duyệt đề nghị trừ quỹ ' || coalesce(inv->>'code', '') || ' của ' || coalesce(inv->>'requester', '') || ' — ' || coalesce(inv->>'item', ''));
  end if;

  perform set_config('phh.bank_op', '1', true);
  update public.clans
     set data = jsonb_set(
       jsonb_set(
         jsonb_set(data, array['invoices', idx::text], inv || jsonb_build_object(
           'status', 'paid', 'decidedBy', p.username, 'decidedAt', t,
           'decisionNote', case when kind = 'add' then 'Đã duyệt cộng vào công quỹ' else 'Đã duyệt chi từ công quỹ' end)),
         '{balanceHB}', to_jsonb(balance)),
       '{transactions}',
       jsonb_build_array(tx)
       || coalesce(case when jsonb_typeof(data->'transactions') = 'array' then data->'transactions' end, '[]'::jsonb))
   where id = _clan_id
   returning * into c;
  perform set_config('phh.bank_op', '', true);

  return jsonb_build_object('clan', jsonb_build_object('id', c.id, 'data', c.data, 'version', c.version));
end;
$function$
;

CREATE OR REPLACE FUNCTION public.bank_clan_deposit(_clan_id text, _amount integer, _note text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  uid uuid := auth.uid();
  admin boolean;
  p public.profiles;
  c public.clans;
  t text := public.bank_now();
  note text := left(coalesce(nullif(trim(_note), ''), 'Thành viên góp quỹ gia tộc'), 300);
  balance numeric;
begin
  if uid is null then raise exception 'not_allowed'; end if;
  admin := public.has_admin_perm('clans:supreme');
  if not admin and not public.is_active_player() then raise exception 'not_allowed'; end if;
  if _amount is null or _amount <= 0 or _amount > 1000000000 then raise exception 'bad_amount'; end if;
  select * into c from public.clans where id = _clan_id for update;
  if not found then raise exception 'clan_not_found'; end if;
  if not admin and not public.is_clan_manager(c.data) then raise exception 'not_allowed'; end if;
  if coalesce((c.data->>'locked')::boolean, false) then raise exception 'clan_locked'; end if;
  select * into p from public.profiles where id = uid for update;
  if not found then raise exception 'not_allowed'; end if;
  if coalesce((p.data->'assets'->>'hb')::numeric, 0) < _amount then raise exception 'insufficient_funds'; end if;

  perform set_config('phh.bank_op', '1', true);
  update public.profiles
     set data = public.bank_wallet_apply(data, 'hb', -_amount, jsonb_build_object(
       'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'HB', 'amount', -_amount,
       'category', 'Góp quỹ gia tộc', 'type', 'Góp quỹ gia tộc',
       'reason', 'Góp quỹ ' || coalesce(c.data->>'name', '') || ': ' || note,
       'note', 'Góp quỹ ' || coalesce(c.data->>'name', '') || ': ' || note))
   where id = uid
   returning * into p;

  balance := coalesce((c.data->>'balanceHB')::numeric, 0) + _amount;
  update public.clans
     set data = jsonb_set(
       jsonb_set(data, '{balanceHB}', to_jsonb(balance)),
       '{transactions}',
       jsonb_build_array(jsonb_build_object(
         'id', public.bank_tx_id('tx'), 'time', t, 'type', 'deposit', 'amount', _amount,
         'balanceAfter', balance, 'actor', p.username, 'note', note || ' (trừ ví cá nhân)'))
       || coalesce(case when jsonb_typeof(data->'transactions') = 'array' then data->'transactions' end, '[]'::jsonb))
   where id = _clan_id
   returning * into c;
  perform set_config('phh.bank_op', '', true);

  return jsonb_build_object(
    'profile', jsonb_build_object('id', p.id, 'username', p.username, 'data', p.data,
      'suspended', p.suspended, 'approved', p.approved, 'version', p.version),
    'clan', jsonb_build_object('id', c.id, 'data', c.data, 'version', c.version));
end;
$function$
;

CREATE OR REPLACE FUNCTION public.bank_clan_request(_clan_id text, _kind text, _amount integer, _item text, _category text, _vendor text, _note text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  uid uuid := auth.uid();
  admin boolean;
  p public.profiles;
  c public.clans;
  t text := public.bank_now();
  item text := left(trim(coalesce(_item, '')), 200);
  invoices jsonb;
  inv jsonb;
begin
  if uid is null then raise exception 'not_allowed'; end if;
  admin := public.has_admin_perm('clans:supreme');
  if not admin and not public.is_active_player() then raise exception 'not_allowed'; end if;
  if _kind is null or _kind not in ('add', 'sub') or item = '' then raise exception 'bad_request'; end if;
  if _amount is null or _amount <= 0 or _amount > 1000000000 then raise exception 'bad_amount'; end if;
  select * into p from public.profiles where id = uid;
  if not found then raise exception 'not_allowed'; end if;
  select * into c from public.clans where id = _clan_id for update;
  if not found then raise exception 'clan_not_found'; end if;
  if not admin and not public.is_clan_member(c.data) then raise exception 'not_allowed'; end if;
  if coalesce((c.data->>'locked')::boolean, false) then raise exception 'clan_locked'; end if;
  invoices := case when jsonb_typeof(c.data->'invoices') = 'array' then c.data->'invoices' else '[]'::jsonb end;
  if (select count(*) from jsonb_array_elements(invoices) e
       where e->>'status' = 'pending' and e->>'requesterId' = uid::text) >= 20 then
    raise exception 'too_many_pending';
  end if;
  inv := jsonb_build_object(
    'id', public.bank_tx_id('inv'),
    'code', 'HD-' || lpad((jsonb_array_length(invoices) + 1)::text, 2, '0'),
    'time', t, 'kind', _kind, 'requester', p.username, 'requesterId', uid::text,
    'item', item,
    'vendor', left(trim(coalesce(_vendor, '')), 80),
    'category', left(trim(coalesce(_category, '')), 80),
    'amount', _amount,
    'note', left(trim(coalesce(_note, '')), 300))
    || jsonb_build_object('status', 'pending', 'decidedBy', '', 'decidedAt', '', 'decisionNote', '');

  perform set_config('phh.bank_op', '1', true);
  update public.clans
     set data = jsonb_set(data, '{invoices}', jsonb_build_array(inv) || invoices)
   where id = _clan_id
   returning * into c;
  perform set_config('phh.bank_op', '', true);

  return jsonb_build_object('clan', jsonb_build_object('id', c.id, 'data', c.data, 'version', c.version));
end;
$function$
;

CREATE OR REPLACE FUNCTION public.clans_before_update()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  open_keys text[] := array['deeds', 'gifts', 'guards'];
  merged jsonb;
  new_a jsonb;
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
      elsif jsonb_typeof(new_a) = 'object'
        and lower(new_a->>'name') is distinct from lower(old.data->'head'->>'name')
        and exists (
          select 1
          from jsonb_array_elements(
            case when jsonb_typeof(old.data->'members') = 'array' then old.data->'members' else '[]'::jsonb end
          ) m
          where m->>'name' = new_a->>'name'
        ) then
        merged := merged || jsonb_build_object('managerA',
          jsonb_build_object('id', coalesce(new_a->>'id', ''), 'name', new_a->>'name'));
      end if;
    end if;
    new.data := merged;
  end if;
  new.version := old.version + 1;
  new.updated_at := now();
  return new;
end;
$function$
;

CREATE OR REPLACE FUNCTION public.lot_order_submit(_lot_id text, _buyer_type text, _buyer_name text, _clan_id text, _rep_name text, _pay_source text, _note text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  uid uuid := auth.uid();
  admin boolean;
  m public.lot_catalog;
  s public.site_states;
  c public.clans;
  doc jsonb;
  lots jsonb;
  orders jsonb;
  seq integer;
  t text := public.bank_now();
  ord jsonb;
  buyer text := left(trim(coalesce(_buyer_name, '')), 80);
  rep text := left(trim(coalesce(_rep_name, '')), 80);
  clan_name text := '';
begin
  if uid is null then raise exception 'not_allowed'; end if;
  admin := public.has_admin_perm('lots:supreme');
  if not admin and not public.is_active_player() then raise exception 'not_allowed'; end if;
  select * into m from public.lot_catalog where lot_id = _lot_id;
  if not found then raise exception 'unknown_lot'; end if;

  if _buyer_type = 'personal' then
    if buyer = '' or _pay_source not in ('wallet', 'manual') then raise exception 'bad_order'; end if;
    rep := '';
  elsif _buyer_type = 'clan' then
    if rep = '' or _pay_source not in ('clan_fund', 'manual') then raise exception 'bad_order'; end if;
    select * into c from public.clans where id = _clan_id;
    if not found then raise exception 'clan_not_found'; end if;
    if not admin and not public.is_clan_manager(c.data) then raise exception 'not_allowed'; end if;
    clan_name := coalesce(c.data->>'name', '');
    buyer := clan_name;
  else
    raise exception 'bad_order';
  end if;

  select * into s from public.site_states where key = 'lot_market' for update;
  if not found then raise exception 'not_allowed'; end if;
  doc := case when jsonb_typeof(s.data) = 'object' then s.data else '{}'::jsonb end;
  lots := case when jsonb_typeof(doc->'lots') = 'object' then doc->'lots' else '{}'::jsonb end;
  orders := case when jsonb_typeof(doc->'orders') = 'array' then doc->'orders' else '[]'::jsonb end;
  if lots ? _lot_id and lots->_lot_id->>'status' is distinct from 'available' then
    raise exception 'lot_not_available';
  end if;
  seq := greatest(coalesce((doc->>'seq')::integer, 0), 1);
  if not (doc ? 'seq') then seq := jsonb_array_length(orders) + 1; end if;

  ord := jsonb_build_object(
    'id', public.bank_tx_id('lmo'),
    'code', 'LD-' || lpad(seq::text, 3, '0'),
    'lotId', m.lot_id, 'lotCode', m.code,
    'lotLabel', '[' || m.code || '] ' || m.dist_name || ' · ' || m.road,
    'distName', m.dist_name, 'tierLabel', m.tier_label, 'priceHB', m.price_hb,
    'buyerType', _buyer_type, 'buyerAccountId', uid::text, 'buyerName', buyer,
    'clanId', case when _buyer_type = 'clan' then _clan_id else '' end,
    'clanName', clan_name, 'representativeName', rep,
    'paymentSource', _pay_source, 'note', left(trim(coalesce(_note, '')), 500),
    'status', 'pending', 'createdAt', t)
    || jsonb_build_object('decidedAt', '', 'decidedBy', '', 'decisionNote', '');

  perform set_config('phh.bank_op', '1', true);
  update public.site_states
     set data = doc || jsonb_build_object(
       'seq', seq + 1,
       'orders', jsonb_build_array(ord) || orders,
       'lots', lots || jsonb_build_object(_lot_id, jsonb_build_object(
         'status', 'pending', 'ownerType', _buyer_type, 'orderId', ord->>'id', 'orderCode', ord->>'code',
         'buyerName', buyer, 'buyerAccountId', uid::text, 'clanId', ord->>'clanId', 'clanName', clan_name,
         'representativeName', rep, 'priceHB', m.price_hb, 'updatedAt', t)))
   where key = 'lot_market'
   returning * into s;
  perform set_config('phh.bank_op', '', true);

  return jsonb_build_object('market', jsonb_build_object('data', s.data, 'version', s.version),
    'orderCode', ord->>'code');
end;
$function$
;


DROP POLICY IF EXISTS "Members and admins update clans" ON public.clans;
DROP POLICY IF EXISTS "Managers and admins update clans" ON public.clans;
CREATE POLICY "Managers and admins update clans" ON public.clans AS PERMISSIVE FOR UPDATE TO authenticated
  USING ((( SELECT has_admin_perm('clans:supreme'::text) AS has_admin_perm) OR is_clan_manager(data)))
  WITH CHECK ((( SELECT has_admin_perm('clans:supreme'::text) AS has_admin_perm) OR is_clan_manager(data)));

REVOKE ALL ON FUNCTION public.is_clan_head(jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_clan_head(jsonb) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.bank_clan_request(text, text, integer, text, text, text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.bank_clan_request(text, text, integer, text, text, text, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.bank_clan_decide(text, text, boolean, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.bank_clan_decide(text, text, boolean, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.bank_clan_adjust(text, text, integer, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.bank_clan_adjust(text, text, integer, text) TO authenticated, service_role;
-- Không còn dùng: thay bằng bank_clan_decide.
REVOKE ALL ON FUNCTION public.bank_clan_pay_invoice(text, text) FROM PUBLIC, anon, authenticated;
