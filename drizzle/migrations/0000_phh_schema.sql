-- ===== database/01_init.sql =====
-- Phủ Hách Hòa — cấu trúc cơ sở dữ liệu (bảng, hàm, trigger, quyền truy cập)
-- Bản đã chỉnh cho Lovable Auth: tài khoản không nằm trong auth.users, hồ sơ được tạo bởi phh_provision_user (04_lovable_auth.sql).

SET check_function_bodies = off;
CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;

-- ===== Kiểu dữ liệu =====
CREATE TYPE public.app_role AS ENUM ('admin');

-- ===== Bảng =====
CREATE TABLE public.admin_invites (
  "email" text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE TABLE public.admin_members (
  "user_id" uuid NOT NULL,
  "role_name" text DEFAULT 'Siêu QTV'::text NOT NULL,
  "display_name" text DEFAULT ''::text NOT NULL,
  "permissions" text[] DEFAULT '{}'::text[] NOT NULL,
  "active" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE TABLE public.admin_private_states (
  "key" text NOT NULL,
  "data" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "version" integer DEFAULT 1 NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE TABLE public.clans (
  "id" text NOT NULL,
  "data" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "version" integer DEFAULT 1 NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE TABLE public.lot_catalog (
  "lot_id" text NOT NULL,
  "code" text NOT NULL,
  "dist_name" text NOT NULL,
  "tier_label" text NOT NULL,
  "num" text NOT NULL,
  "road" text NOT NULL,
  "price_hb" integer NOT NULL
);
CREATE TABLE public.phh_roulette_settings (
  "id" smallint DEFAULT 1 NOT NULL,
  "mv_normal" numeric DEFAULT 50 NOT NULL,
  "mv_overstep" numeric DEFAULT 90 NOT NULL,
  "tqtp_weights" jsonb DEFAULT '[12, 5, 4, 2, 1.5, 10, 7.5, 5, 0.5, 7, 5, 6, 3, 2, 1, 1]'::jsonb NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE TABLE public.phh_tqtp_history (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "slot_index" integer NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE TABLE public.profiles (
  "id" uuid NOT NULL,
  "username" text NOT NULL,
  "data" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "extras" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "suspended" boolean DEFAULT false NOT NULL,
  "version" integer DEFAULT 1 NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "approved" boolean DEFAULT false NOT NULL
);
CREATE TABLE public.site_states (
  "key" text NOT NULL,
  "data" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "version" integer DEFAULT 1 NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE TABLE public.user_roles (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "role" app_role NOT NULL
);

-- ===== Ràng buộc =====
ALTER TABLE public.admin_invites ADD CONSTRAINT "admin_invites_pkey" PRIMARY KEY (email);
ALTER TABLE public.admin_members ADD CONSTRAINT "admin_members_pkey" PRIMARY KEY (user_id);
ALTER TABLE public.admin_private_states ADD CONSTRAINT "admin_private_states_pkey" PRIMARY KEY (key);
ALTER TABLE public.clans ADD CONSTRAINT "clans_pkey" PRIMARY KEY (id);
ALTER TABLE public.lot_catalog ADD CONSTRAINT "lot_catalog_pkey" PRIMARY KEY (lot_id);
ALTER TABLE public.phh_roulette_settings ADD CONSTRAINT "phh_roulette_settings_pkey" PRIMARY KEY (id);
ALTER TABLE public.phh_tqtp_history ADD CONSTRAINT "phh_tqtp_history_pkey" PRIMARY KEY (id);
ALTER TABLE public.profiles ADD CONSTRAINT "profiles_pkey" PRIMARY KEY (id);
ALTER TABLE public.site_states ADD CONSTRAINT "site_states_pkey" PRIMARY KEY (key);
ALTER TABLE public.user_roles ADD CONSTRAINT "user_roles_pkey" PRIMARY KEY (id);
ALTER TABLE public.user_roles ADD CONSTRAINT "user_roles_user_id_role_key" UNIQUE (user_id, role);
ALTER TABLE public.phh_roulette_settings ADD CONSTRAINT "phh_roulette_settings_id_check" CHECK ((id = 1));
ALTER TABLE public.phh_roulette_settings ADD CONSTRAINT "phh_roulette_settings_mv_normal_check" CHECK (((mv_normal >= (0)::numeric) AND (mv_normal <= (100)::numeric)));
ALTER TABLE public.phh_roulette_settings ADD CONSTRAINT "phh_roulette_settings_mv_overstep_check" CHECK (((mv_overstep >= (0)::numeric) AND (mv_overstep <= (100)::numeric)));
ALTER TABLE public.phh_tqtp_history ADD CONSTRAINT "phh_tqtp_history_slot_index_check" CHECK (((slot_index >= 0) AND (slot_index <= 15)));
ALTER TABLE public.profiles ADD CONSTRAINT "profiles_username_format" CHECK ((username ~ '^[a-z0-9_.-]{3,32}$'::text));
ALTER TABLE public.admin_members ADD CONSTRAINT "admin_members_user_id_fkey" FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE;
ALTER TABLE public.user_roles ADD CONSTRAINT "user_roles_user_id_fkey" FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE;

-- ===== Chỉ mục =====
CREATE INDEX phh_tqtp_history_user_created_idx ON public.phh_tqtp_history USING btree (user_id, created_at DESC);
CREATE UNIQUE INDEX profiles_username_key ON public.profiles USING btree (username);

-- ===== Hàm =====
CREATE OR REPLACE FUNCTION public.admin_assert_can_assign(_target uuid, _role text, _perms text[])
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  p text;
begin
  if _target = auth.uid() then raise exception 'cannot_change_self'; end if;
  if not (_role = any(public.admin_role_names())) then raise exception 'bad_role'; end if;
  if not (coalesce(_perms, '{}') <@ public.admin_permission_ids()) then raise exception 'bad_permission'; end if;
  if public.has_admin_perm('system:supreme') then return; end if;
  if exists (select 1 from public.admin_members
              where user_id = _target and (role_name = 'Siêu QTV' or 'system:supreme' = any(permissions))) then
    raise exception 'not_allowed';
  end if;
  if _role = 'Siêu QTV' then raise exception 'not_allowed'; end if;
  foreach p in array coalesce(_perms, '{}') loop
    if not public.has_admin_perm(p) then raise exception 'not_allowed'; end if;
  end loop;
end;
$function$;

CREATE OR REPLACE FUNCTION public.admin_grant(_username text, _display_name text, _role_name text, _permissions text[])
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  target uuid;
  perms text[] := coalesce(_permissions, '{}');
begin
  if auth.uid() is null or not public.has_admin_perm('system:accounts') then raise exception 'not_allowed'; end if;
  select id into target from public.profiles where username = lower(trim(_username));
  if target is null then raise exception 'user_not_found'; end if;
  perform public.admin_assert_can_assign(target, _role_name, perms);
  if _role_name = 'Siêu QTV' then perms := public.admin_permission_ids(); end if;
  insert into public.admin_members (user_id, role_name, display_name, permissions, active)
  values (target, _role_name, left(coalesce(nullif(trim(_display_name), ''), lower(trim(_username))), 120), perms, true)
  on conflict (user_id) do update
    set role_name = excluded.role_name, display_name = excluded.display_name,
        permissions = excluded.permissions, active = true, updated_at = now();
  insert into public.user_roles (user_id, role) values (target, 'admin') on conflict do nothing;
  perform set_config('phh.admin_op', '1', true);
  update public.profiles set approved = true where id = target and not approved;
  perform set_config('phh.admin_op', '', true);
  return target;
end;
$function$;

CREATE OR REPLACE FUNCTION public.admin_log_append(_entries jsonb)
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  uname text;
  fresh jsonb;
  added integer;
begin
  if auth.uid() is null or not public.is_admin_member() then raise exception 'not_allowed'; end if;
  if jsonb_typeof(_entries) is distinct from 'array' then raise exception 'bad_entries'; end if;
  select username into uname from public.profiles where id = auth.uid();
  select coalesce(jsonb_agg(jsonb_build_object(
           'time', public.bank_now(), 'user', uname,
           'module', left(coalesce(e.value->>'module', ''), 80),
           'action', left(coalesce(e.value->>'action', ''), 160),
           'detail', left(coalesce(e.value->>'detail', ''), 600)) order by e.ord), '[]'::jsonb),
         count(*)
    into fresh, added
    from (select value, ord from jsonb_array_elements(_entries) with ordinality as t(value, ord) order by ord limit 100) e;
  if added = 0 then return 0; end if;
  update public.admin_private_states s
     set data = jsonb_set(
       (case when jsonb_typeof(s.data) = 'object' then s.data else '{}'::jsonb end) - 'accounts',
       '{logs}',
       (select coalesce(jsonb_agg(x.v order by x.o), '[]'::jsonb)
          from (select v, o from jsonb_array_elements(
                  fresh || (case when jsonb_typeof(s.data->'logs') = 'array' then s.data->'logs' else '[]'::jsonb end)
                ) with ordinality as l(v, o) order by o limit 500) x))
   where s.key = 'main';
  return added;
end;
$function$;

CREATE OR REPLACE FUNCTION public.admin_log_clear()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  uname text;
begin
  if auth.uid() is null or not public.has_admin_perm('system:backup') then raise exception 'not_allowed'; end if;
  select username into uname from public.profiles where id = auth.uid();
  update public.admin_private_states
     set data = jsonb_build_object('logs', jsonb_build_array(jsonb_build_object(
       'time', public.bank_now(), 'user', uname, 'module', 'Hệ thống',
       'action', 'Xóa nhật ký', 'detail', 'Xóa toàn bộ nhật ký kiểm toán')))
   where key = 'main';
end;
$function$;

CREATE OR REPLACE FUNCTION public.admin_remove(_user_id uuid)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  m public.admin_members;
begin
  if auth.uid() is null or not public.has_admin_perm('system:accounts') then raise exception 'not_allowed'; end if;
  select * into m from public.admin_members where user_id = _user_id;
  if not found then raise exception 'user_not_found'; end if;
  perform public.admin_assert_can_assign(_user_id, m.role_name, '{}');
  delete from public.admin_members where user_id = _user_id;
  delete from public.user_roles where user_id = _user_id and role = 'admin';
end;
$function$;

CREATE OR REPLACE FUNCTION public.admin_roster()
 RETURNS TABLE(user_id uuid, username text, display_name text, role_name text, permissions text[], active boolean, created_at timestamp with time zone)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if not public.is_admin_member() then raise exception 'not_allowed'; end if;
  return query
    select m.user_id, p.username, m.display_name, m.role_name, m.permissions, m.active, m.created_at
    from public.admin_members m join public.profiles p on p.id = m.user_id
    order by m.created_at, m.user_id;
end;
$function$;

CREATE OR REPLACE FUNCTION public.admin_set_active(_user_id uuid, _active boolean)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  m public.admin_members;
begin
  if auth.uid() is null or not public.has_admin_perm('system:accounts') then raise exception 'not_allowed'; end if;
  select * into m from public.admin_members where user_id = _user_id;
  if not found then raise exception 'user_not_found'; end if;
  perform public.admin_assert_can_assign(_user_id, m.role_name, '{}');
  update public.admin_members set active = coalesce(_active, false), updated_at = now() where user_id = _user_id;
  if coalesce(_active, false) then
    insert into public.user_roles (user_id, role) values (_user_id, 'admin') on conflict do nothing;
  else
    delete from public.user_roles where user_id = _user_id and role = 'admin';
  end if;
end;
$function$;

CREATE OR REPLACE FUNCTION public.admin_update_member(_user_id uuid, _role_name text, _permissions text[])
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  perms text[] := coalesce(_permissions, '{}');
begin
  if auth.uid() is null or not public.has_admin_perm('system:rbac') then raise exception 'not_allowed'; end if;
  if not exists (select 1 from public.admin_members where user_id = _user_id) then raise exception 'user_not_found'; end if;
  perform public.admin_assert_can_assign(_user_id, _role_name, perms);
  if _role_name = 'Siêu QTV' then perms := public.admin_permission_ids(); end if;
  update public.admin_members
     set role_name = _role_name, permissions = perms, updated_at = now()
   where user_id = _user_id;
end;
$function$;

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
  if not admin and not public.is_clan_member(c.data) then raise exception 'not_allowed'; end if;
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
$function$;

CREATE OR REPLACE FUNCTION public.bank_clan_pay_invoice(_clan_id text, _invoice_id text)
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
  amount numeric;
  balance numeric;
begin
  if uid is null then raise exception 'not_allowed'; end if;
  admin := public.has_admin_perm('clans:supreme');
  select * into p from public.profiles where id = uid;
  if not found then raise exception 'not_allowed'; end if;
  select * into c from public.clans where id = _clan_id for update;
  if not found then raise exception 'clan_not_found'; end if;
  if not admin and not (
    public.is_active_player()
    and (lower(c.data->'head'->>'name') = p.username or lower(c.data->'managerA'->>'name') = p.username)
  ) then
    raise exception 'not_allowed';
  end if;
  if coalesce((c.data->>'locked')::boolean, false) then raise exception 'clan_locked'; end if;

  select (e.ord - 1)::integer, e.value into idx, inv
    from jsonb_array_elements(
      case when jsonb_typeof(c.data->'invoices') = 'array' then c.data->'invoices' else '[]'::jsonb end
    ) with ordinality as e(value, ord)
   where e.value->>'id' = _invoice_id
   limit 1;
  if inv is null or inv->>'status' is distinct from 'pending' then raise exception 'invoice_not_pending'; end if;
  amount := round(coalesce((inv->>'amount')::numeric, 0));
  if amount <= 0 then raise exception 'bad_amount'; end if;
  balance := coalesce((c.data->>'balanceHB')::numeric, 0);
  if amount > balance then raise exception 'insufficient_funds'; end if;
  balance := balance - amount;

  perform set_config('phh.bank_op', '1', true);
  update public.clans
     set data = jsonb_set(
       jsonb_set(
         jsonb_set(data, array['invoices', idx::text], inv || jsonb_build_object(
           'status', 'paid', 'decidedBy', p.username, 'decidedAt', t,
           'decisionNote', 'Đã duyệt chi từ công quỹ')),
         '{balanceHB}', to_jsonb(balance)),
       '{transactions}',
       jsonb_build_array(jsonb_build_object(
         'id', public.bank_tx_id('tx'), 'time', t, 'type', 'invoice_paid', 'amount', -amount,
         'balanceAfter', balance, 'actor', p.username,
         'note', 'Duyệt hoá đơn ' || coalesce(inv->>'code', '') || ' của ' || coalesce(inv->>'requester', '') || ' — ' || coalesce(inv->>'item', '')))
       || coalesce(case when jsonb_typeof(data->'transactions') = 'array' then data->'transactions' end, '[]'::jsonb))
   where id = _clan_id
   returning * into c;
  perform set_config('phh.bank_op', '', true);

  return jsonb_build_object('clan', jsonb_build_object('id', c.id, 'data', c.data, 'version', c.version));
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
begin
  if uid is null then raise exception 'not_allowed'; end if;
  if not public.has_admin_perm('players:manage') and not public.is_active_player() then raise exception 'not_allowed'; end if;
  if _action not in ('buy', 'offer', 'remove') then raise exception 'bad_action'; end if;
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
      doc := public.bank_wallet_apply(doc, 'cd', merit, jsonb_build_object(
        'id', public.bank_tx_id('ptx'), 'time', t, 'currency', 'CĐ', 'amount', merit,
        'category', 'Dâng lễ Chính Giác', 'reason', 'Dâng "' || _name || '" tại Chính Giác Cung'));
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

CREATE OR REPLACE FUNCTION public.bump_version()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
begin
  new.version := old.version + 1;
  new.updated_at := now();
  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.clans_before_update()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  guarded text[] := array['balanceHB', 'transactions'];
begin
  new.id := old.id;
  new.created_at := old.created_at;
  if auth.uid() is not null and not public.has_admin_perm('clans:supreme')
     and coalesce(current_setting('phh.bank_op', true), '') <> '1' then
    new.data := (case when jsonb_typeof(new.data) = 'object' then new.data else '{}'::jsonb end - guarded)
      || public.bank_pick(old.data, guarded);
  end if;
  new.version := old.version + 1;
  new.updated_at := now();
  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.grant_admin_by_username(_username text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  target uuid;
begin
  if auth.uid() is null or not public.has_role(auth.uid(), 'admin') then
    raise exception 'not_allowed';
  end if;
  select id into target from public.profiles where username = lower(trim(_username));
  if target is null then
    raise exception 'user_not_found';
  end if;
  insert into public.user_roles (user_id, role) values (target, 'admin') on conflict do nothing;
  update public.profiles set approved = true where id = target and not approved;
  return target;
end;
$function$;


CREATE OR REPLACE FUNCTION public.lot_order_cancel(_order_id text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  uid uuid := auth.uid();
  admin boolean;
  p public.profiles;
  s public.site_states;
  doc jsonb;
  lots jsonb;
  idx integer;
  ord jsonb;
  lot_id text;
begin
  if uid is null then raise exception 'not_allowed'; end if;
  admin := public.has_admin_perm('lots:supreme');
  if not admin and not public.is_active_player() then raise exception 'not_allowed'; end if;
  select * into p from public.profiles where id = uid;
  if not found then raise exception 'not_allowed'; end if;
  select * into s from public.site_states where key = 'lot_market' for update;
  if not found then raise exception 'not_allowed'; end if;
  doc := case when jsonb_typeof(s.data) = 'object' then s.data else '{}'::jsonb end;
  lots := case when jsonb_typeof(doc->'lots') = 'object' then doc->'lots' else '{}'::jsonb end;
  select (e.ord - 1)::integer, e.value into idx, ord
    from jsonb_array_elements(
      case when jsonb_typeof(doc->'orders') = 'array' then doc->'orders' else '[]'::jsonb end
    ) with ordinality as e(value, ord)
   where e.value->>'id' = _order_id
   limit 1;
  if ord is null or ord->>'status' is distinct from 'pending' then raise exception 'order_not_pending'; end if;
  if not admin and ord->>'buyerAccountId' is distinct from uid::text then raise exception 'not_allowed'; end if;
  lot_id := ord->>'lotId';
  if lots->lot_id->>'orderId' = _order_id then lots := lots - lot_id; end if;

  perform set_config('phh.bank_op', '1', true);
  update public.site_states
     set data = jsonb_set(
       jsonb_set(doc, array['orders', idx::text], ord || jsonb_build_object(
         'status', 'cancelled', 'decidedAt', public.bank_now(), 'decidedBy', p.username,
         'decisionNote', 'Đã rút đơn khi chưa duyệt.')),
       '{lots}', lots)
   where key = 'lot_market'
   returning * into s;
  perform set_config('phh.bank_op', '', true);

  return jsonb_build_object('market', jsonb_build_object('data', s.data, 'version', s.version));
end;
$function$;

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
    if not admin and not public.is_clan_member(c.data) then raise exception 'not_allowed'; end if;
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
$function$;

CREATE OR REPLACE FUNCTION public.matvong_admin_get_tokens(_user_id uuid)
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  token_text text;
begin
  if auth.uid() is null or not public.has_admin_perm('players:manage') then raise exception 'not_allowed'; end if;
  select extras->'matvong'->>'tokens' into token_text from public.profiles where id = _user_id;
  if not found then raise exception 'user_not_found'; end if;
  if coalesce(token_text, '') !~ '^[0-9]+$' then return 5; end if;
  begin return least(999, token_text::integer); exception when numeric_value_out_of_range then return 999; end;
end;
$function$;

CREATE OR REPLACE FUNCTION public.matvong_admin_set_tokens(_user_id uuid, _tokens integer)
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  player public.profiles;
  state jsonb;
begin
  if auth.uid() is null or not public.has_admin_perm('players:manage') then raise exception 'not_allowed'; end if;
  if _tokens is null or _tokens < 0 or _tokens > 999 then raise exception 'bad_amount'; end if;
  select * into player from public.profiles where id = _user_id for update;
  if not found then raise exception 'user_not_found'; end if;
  state := public.phh_matvong_normalize(player.extras->'matvong');
  state := jsonb_set(state, '{tokens}', to_jsonb(_tokens), true);
  perform set_config('phh.matvong_op', '1', true);
  update public.profiles set extras = jsonb_set(case when jsonb_typeof(extras) = 'object' then extras else '{}'::jsonb end, '{matvong}', state, true) where id = _user_id;
  perform set_config('phh.matvong_op', '', true);
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object('module', 'Mật Vọng', 'action', 'Điều chỉnh lệnh Mật Vọng', 'detail', 'Đã cập nhật số lệnh cho tài khoản người chơi.')));
  return _tokens;
end;
$function$;

CREATE OR REPLACE FUNCTION public.matvong_clear_history()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  player public.profiles;
  state jsonb;
  stored_profile jsonb;
begin
  if auth.uid() is null or (not public.is_active_player() and not public.is_admin_member()) then raise exception 'not_allowed'; end if;
  select * into player from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  state := public.phh_matvong_normalize(player.extras->'matvong');
  state := jsonb_set(state, '{history}', '[]'::jsonb, true);
  stored_profile := public.phh_matvong_store_self(state);
  return jsonb_build_object('profile', stored_profile);
end;
$function$;

CREATE OR REPLACE FUNCTION public.matvong_draw_clue(_entry jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  player public.profiles;
  state jsonb;
  entry jsonb;
  stored_profile jsonb;
  level_name text;
  cost integer;
  tokens integer;
  code text;
  time_text text;
begin
  if auth.uid() is null or (not public.is_active_player() and not public.is_admin_member()) then raise exception 'not_allowed'; end if;
  if jsonb_typeof(_entry) <> 'object' then raise exception 'bad_entry'; end if;
  level_name := coalesce(_entry->>'lvl', '');
  cost := case level_name when 'Phong Văn' then 1 when 'Lược Vụ' then 2 when 'Phá Cục' then 3 else null end;
  if cost is null or coalesce(_entry->>'box', '') = '' or coalesce(_entry->>'kw', '') = '' then raise exception 'bad_entry'; end if;
  select * into player from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  state := public.phh_matvong_normalize(player.extras->'matvong');
  begin tokens := coalesce(nullif(state->>'tokens', '')::integer, 0);
  exception when invalid_text_representation or numeric_value_out_of_range then raise exception 'bad_player_state'; end;
  if tokens < cost then raise exception 'insufficient_tokens'; end if;
  code := 'MVL-' || upper(substr(md5(gen_random_uuid()::text), 1, 5));
  time_text := to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI');
  entry := _entry || jsonb_build_object('code', code, 'cost', cost, 'time', time_text);
  state := jsonb_set(state, '{tokens}', to_jsonb(tokens - cost), true);
  state := jsonb_set(state, '{history}', jsonb_build_array(entry) || coalesce(state->'history', '[]'::jsonb), true);
  stored_profile := public.phh_matvong_store_self(state);
  return jsonb_build_object('profile', stored_profile, 'entry', entry);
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
  if coalesce(trim(_title), '') = '' or coalesce(trim(_content), '') = '' or length(_title) > 180 or length(coalesce(_clues, '')) > 300 or length(_content) > 8000 then raise exception 'bad_entry'; end if;
  select * into player from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_allowed'; end if;
  state := public.phh_matvong_normalize(player.extras->'matvong');
  begin remaining := coalesce(nullif(state->'quotas'->>'deduction', '')::integer, 0);
  exception when invalid_text_representation or numeric_value_out_of_range then raise exception 'bad_player_state'; end;
  if remaining < 1 then raise exception 'quota_exhausted'; end if;
  state := jsonb_set(state, '{quotas,deduction}', to_jsonb(remaining - 1), true);
  valid_clue := coalesce(trim(_clues), '') <> '';
  item := jsonb_build_object('id', 'DD-' || upper(substr(md5(gen_random_uuid()::text), 1, 5)), 'author', coalesce(nullif(trim(state->>'character'), ''), 'Người chơi chính tuyến'), 'title', trim(_title), 'score', 0, 'rewardHK', 0, 'validClue', valid_clue, 'status', case when valid_clue then 'Chờ xác nhận' else 'Đã hủy' end, 'note', left(case when valid_clue then 'Manh mối: ' || trim(_clues) || ' | ' else '' end || trim(_content), 220), 'createdAt', to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI'));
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
  item := jsonb_build_object('id', 'RM-' || upper(substr(md5(gen_random_uuid()::text), 1, 5)), 'author', coalesce(nullif(trim(state->>'character'), ''), 'Người chơi ẩn danh'), 'scope', _scope, 'content', trim(_content), 'overstep', coalesce(_overstep, false), 'status', 'Chờ duyệt', 'spinResult', '', 'witnessGranted', false, 'createdAt', to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI'));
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
  item := jsonb_build_object('id', 'TR-' || upper(substr(md5(gen_random_uuid()::text), 1, 5)), 'author', coalesce(nullif(trim(state->>'character'), ''), 'Người chơi chính tuyến'), 'action', _action, 'typeLabel', case when is_delete then 'Xóa manh mối' else 'Giảm người tiếp cận' end, 'lvl', _level, 'target', left(trim(_target), 240), 'count', count_value, 'reason', left(coalesce(_reason, ''), 1000), 'costHK', cost, 'status', 'Chờ QTV xác nhận', 'createdAt', to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI'));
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
  foreach k in array array['lastReset','showPhuBac','clueOverrides','customClues','rumors','deductions','traceActions'] loop
    if doc ? k then result := result || jsonb_build_object(k, doc->k); end if;
  end loop;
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
  return merged;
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
  update public.profiles
    set extras = jsonb_set(case when jsonb_typeof(extras) = 'object' then extras else '{}'::jsonb end, '{matvong}', _state, true)
    where id = auth.uid()
    returning * into saved;
  perform set_config('phh.matvong_op', '', true);
  if not found then raise exception 'not_allowed'; end if;
  return jsonb_build_object('id', saved.id, 'username', saved.username, 'extras', saved.extras, 'version', saved.version);
end;
$function$;

CREATE OR REPLACE FUNCTION public.phh_matvong_week_key()
 RETURNS text
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  local_now timestamp := now() AT TIME ZONE 'Asia/Ho_Chi_Minh';
  reset_date date;
  days_back integer;
begin
  days_back := (extract(dow from local_now)::integer - 5 + 7) % 7;
  reset_date := local_now::date - days_back;
  if reset_date = local_now::date and local_now::time < time '09:00' then
    reset_date := reset_date - 7;
  end if;
  return to_char(reset_date, 'YYYY-MM-DD') || ' 09:00';
end;
$function$;

CREATE OR REPLACE FUNCTION public.profiles_before_update()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  guarded text[] := array['assets', 'transactions', 'trapLe'];
begin
  new.id := old.id;
  new.created_at := old.created_at;
  if auth.uid() is not null and not public.has_admin_perm('players:manage')
     and coalesce(current_setting('phh.admin_op', true), '') <> '1' then
    new.username := old.username;
    new.suspended := old.suspended;
    new.approved := old.approved;
    if coalesce(current_setting('phh.bank_op', true), '') <> '1' then
      new.data := (case when jsonb_typeof(new.data) = 'object' then new.data else '{}'::jsonb end - guarded)
        || public.bank_pick(old.data, guarded);
    end if;
  end if;
  new.version := old.version + 1;
  new.updated_at := now();
  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.profiles_matvong_guard()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  protected_fields text[] := array['tokens', 'weekKey', 'quotas', 'history', 'rumorInvHistory'];
  old_extras jsonb := case when jsonb_typeof(old.extras) = 'object' then old.extras else '{}'::jsonb end;
  new_extras jsonb := case when jsonb_typeof(new.extras) = 'object' then new.extras else '{}'::jsonb end;
  old_mv jsonb := case when jsonb_typeof(old.extras->'matvong') = 'object' then old.extras->'matvong' else '{}'::jsonb end;
  new_mv jsonb := case when jsonb_typeof(new.extras->'matvong') = 'object' then new.extras->'matvong' else '{}'::jsonb end;
  field_name text;
  invalid_hk boolean := false;
begin
  if auth.uid() is not null
     and not public.has_admin_perm('players:manage')
     and coalesce(current_setting('phh.matvong_op', true), '') <> '1' then
    if old_extras ? 'matvong' and not (new_extras ? 'matvong') then new_mv := old_mv; end if;
    foreach field_name in array protected_fields loop
      if old_mv ? field_name then new_mv := jsonb_set(new_mv, array[field_name], old_mv->field_name, true);
      else new_mv := new_mv - field_name; end if;
    end loop;
    if new_mv ? 'hk' then
      if jsonb_typeof(new_mv->'hk') <> 'number' then invalid_hk := true;
      else invalid_hk := (new_mv->>'hk')::numeric < 0 or (new_mv->>'hk')::numeric > 99999; end if;
    end if;
    if invalid_hk then
      if old_mv ? 'hk' then new_mv := jsonb_set(new_mv, '{hk}', old_mv->'hk', true);
      else new_mv := jsonb_set(new_mv, '{hk}', '500'::jsonb, true); end if;
    end if;
    if old_extras ? 'matvong' or new_extras ? 'matvong' then
      new.extras := jsonb_set(new_extras, '{matvong}', new_mv, true);
    end if;
  end if;
  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.roulette_admin_spin_matvong(_rumor_id text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  doc jsonb;
  next_doc jsonb;
  rumor jsonb;
  success boolean;
  chance numeric;
  result_text text;
  state_version integer;
begin
  if auth.uid() is null or not public.has_admin_perm('matvong:rumor') then raise exception 'not_allowed'; end if;
  select data, version into doc, state_version from public.site_states where key = 'admin_state' for update;
  if not found then raise exception 'state_missing'; end if;
  select value into rumor from jsonb_array_elements(case when jsonb_typeof(doc->'rumors') = 'array' then doc->'rumors' else '[]'::jsonb end) as q(value)
    where value->>'id' = _rumor_id limit 1;
  if rumor is null then raise exception 'unknown_target'; end if;
  select case when coalesce((rumor->>'overstep')::boolean, false) then mv_overstep else mv_normal end
    into chance from public.phh_roulette_settings where id = 1;
  success := random() * 100 < chance;
  result_text := case when success then 'TRÚNG: Xác định được nguồn tung tin đồn!' else 'TRƯỢT: Không ra manh mối.' end;
  next_doc := jsonb_set(doc, '{rumors}', (
    select coalesce(jsonb_agg(case when value->>'id' = _rumor_id then jsonb_set(value, '{spinResult}', to_jsonb(result_text), true) else value end order by ord), '[]'::jsonb)
      from jsonb_array_elements(doc->'rumors') with ordinality as q(value, ord)
  ), true);
  update public.site_states set data = next_doc where key = 'admin_state' returning data, version into next_doc, state_version;
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object(
    'module', 'Mật Vọng', 'action', 'Quay điều tra tin đồn', 'detail', left(_rumor_id || ': ' || result_text, 600)
  )));
  return jsonb_build_object('ok', success, 'result', result_text, 'admin_state', jsonb_build_object('data', next_doc, 'version', state_version));
end;
$function$;

CREATE OR REPLACE FUNCTION public.roulette_admin_spin_mtad(_order_id text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  doc jsonb;
  next_doc jsonb;
  order_row jsonb;
  success boolean;
  result_text text;
  state_version integer;
begin
  if auth.uid() is null or not public.has_admin_perm('mtad:spin') then raise exception 'not_allowed'; end if;
  select data, version into doc, state_version from public.site_states where key = 'admin_state' for update;
  if not found then raise exception 'state_missing'; end if;
  select value into order_row from jsonb_array_elements(case when jsonb_typeof(doc->'mtadOrders') = 'array' then doc->'mtadOrders' else '[]'::jsonb end) as q(value)
    where value->>'id' = _order_id limit 1;
  if order_row is null then raise exception 'unknown_target'; end if;
  success := random() < 0.5;
  result_text := case when success then 'TRÚNG (50%): Có manh mối tra ra chủ nhân phía sau!' else 'TRƯỢT (50%): Không tìm ra chủ nhân phía sau.' end;
  next_doc := jsonb_set(doc, '{mtadOrders}', (
    select coalesce(jsonb_agg(case when value->>'id' = _order_id then jsonb_set(value, '{spinResult}', to_jsonb(result_text), true) else value end order by ord), '[]'::jsonb)
      from jsonb_array_elements(doc->'mtadOrders') with ordinality as q(value, ord)
  ), true);
  update public.site_states set data = next_doc where key = 'admin_state' returning data, version into next_doc, state_version;
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object(
    'module', 'Minh Tranh', 'action', 'Quay tra chủ nhân', 'detail', left(_order_id || ': ' || result_text, 600)
  )));
  return jsonb_build_object('ok', success, 'result', result_text, 'admin_state', jsonb_build_object('data', next_doc, 'version', state_version));
end;
$function$;

CREATE OR REPLACE FUNCTION public.roulette_clear_tqtp_history()
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if auth.uid() is null or (not public.is_active_player() and not public.is_admin_member()) then raise exception 'not_allowed'; end if;
  delete from public.phh_tqtp_history where user_id = auth.uid();
  return true;
end;
$function$;

CREATE OR REPLACE FUNCTION public.roulette_get_settings()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  result jsonb := '{}'::jsonb;
  settings public.phh_roulette_settings;
begin
  if auth.uid() is null or not public.is_admin_member() then raise exception 'not_allowed'; end if;
  select * into settings from public.phh_roulette_settings where id = 1;
  if public.has_admin_perm('matvong:rates') then
    result := result || jsonb_build_object('mvRates', jsonb_build_object('normal', settings.mv_normal, 'overstep', settings.mv_overstep));
  end if;
  if public.has_admin_perm('cgc:rates') then
    result := result || jsonb_build_object('tqtpWeights', settings.tqtp_weights);
  end if;
  return result;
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
  result_code := 'RINV-' || upper(substr(md5(gen_random_uuid()::text), 1, 5));
  witness := scope_name in ('Hậu cung', 'Quan trường');
  mv := jsonb_set(mv, '{hk}', to_jsonb(current_hk - investigation_cost), true);
  mv := jsonb_set(mv, '{quotas,invRumor}', to_jsonb(remaining_quota - 1), true);
  history_item := jsonb_build_object('code', result_code, 'rumorId', _rumor_id, 'scope', scope_name, 'costHK', investigation_cost, 'ok', success, 'result', result_text, 'witness', witness, 'time', to_char(now() AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI'));
  mv := jsonb_set(mv, '{rumorInvHistory}', jsonb_build_array(history_item) || case when jsonb_typeof(mv->'rumorInvHistory') = 'array' then mv->'rumorInvHistory' else '[]'::jsonb end, true);
  next_doc := jsonb_set(rumor_doc, '{rumors}', (
    select coalesce(jsonb_agg(case when value->>'id' = _rumor_id then jsonb_set(value, '{spinResult}', to_jsonb(result_code || ': ' || result_text || case when success and witness then ' (đủ điều kiện thuê NPC làm chứng)' else '' end), true) else value end order by ord), '[]'::jsonb)
    from jsonb_array_elements(rumor_doc->'rumors') with ordinality as q(value, ord)
  ), true);
  perform set_config('phh.matvong_op', '1', true);
  update public.profiles set extras = jsonb_set(own_extras, '{matvong}', mv, true) where id = auth.uid() returning * into player;
  update public.site_states set data = next_doc where key = 'admin_state' returning data, version into next_doc, state_version;
  perform set_config('phh.matvong_op', '', true);
  return jsonb_build_object('ok', success, 'code', result_code, 'result', result_text, 'costHK', investigation_cost,
    'profile', jsonb_build_object('id', player.id, 'username', player.username, 'extras', player.extras, 'version', player.version),
    'admin_state', jsonb_build_object('data', public.phh_admin_state_view(next_doc), 'version', state_version));
end;
$function$;

CREATE OR REPLACE FUNCTION public.roulette_reset_mv_rates()
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if auth.uid() is null or not public.has_admin_perm('matvong:rates') then raise exception 'not_allowed'; end if;
  update public.phh_roulette_settings set mv_normal = 50, mv_overstep = 90, updated_at = now() where id = 1;
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object(
    'module', 'Mật Vọng', 'action', 'Khôi phục tỷ lệ quay mật', 'detail', 'Đã khôi phục tỷ lệ mặc định.'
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
    set tqtp_weights = '[12,5,4,2,1.5,10,7.5,5,0.5,7,5,6,3,2,1,1]'::jsonb, updated_at = now()
    where id = 1;
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object(
    'module', 'Chính Giác Cung', 'action', 'Khôi phục tỷ lệ quay TQTP', 'detail', 'Đã khôi phục trọng số mặc định.'
  )));
  return true;
end;
$function$;

CREATE OR REPLACE FUNCTION public.roulette_set_mv_rates(_normal numeric, _overstep numeric)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if auth.uid() is null or not public.has_admin_perm('matvong:rates') then raise exception 'not_allowed'; end if;
  if _normal is null or _overstep is null or _normal < 0 or _normal > 100 or _overstep < 0 or _overstep > 100 then
    raise exception 'bad_rates';
  end if;
  update public.phh_roulette_settings
    set mv_normal = _normal, mv_overstep = _overstep, updated_at = now()
    where id = 1;
  perform public.admin_log_append(jsonb_build_array(jsonb_build_object(
    'module', 'Mật Vọng', 'action', 'Cập nhật tỷ lệ quay mật', 'detail', 'Đã lưu tỷ lệ bình thường và vượt cấp.'
  )));
  return true;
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
  if _weights is null or jsonb_typeof(_weights) <> 'array' or jsonb_array_length(_weights) <> 16 then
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
    'module', 'Chính Giác Cung', 'action', 'Cập nhật tỷ lệ quay TQTP', 'detail', 'Đã lưu trọng số 16 ô quay.'
  )));
  return true;
end;
$function$;

CREATE OR REPLACE FUNCTION public.roulette_spin_mv_demo(_overstep boolean)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  chance numeric;
begin
  select case when coalesce(_overstep, false) then mv_overstep else mv_normal end
    into chance from public.phh_roulette_settings where id = 1;
  return random() * 100 < chance;
end;
$function$;

CREATE OR REPLACE FUNCTION public.roulette_spin_tqtp()
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  weights jsonb;
  total_weight numeric;
  remaining numeric;
  weight numeric;
  slot_index integer := 15;
  i integer;
begin
  if auth.uid() is not null and not public.is_active_player() and not public.is_admin_member() then
    raise exception 'not_allowed';
  end if;
  select tqtp_weights into weights from public.phh_roulette_settings where id = 1;
  select sum((value #>> '{}')::numeric) into total_weight from jsonb_array_elements(weights);
  if total_weight is null or total_weight <= 0 then raise exception 'bad_weights'; end if;
  remaining := random() * total_weight;
  for i in 0..15 loop
    weight := (weights ->> i)::numeric;
    if weight > 0 and remaining < weight then
      slot_index := i;
      exit;
    end if;
    remaining := remaining - weight;
  end loop;
  if auth.uid() is not null then
    insert into public.phh_tqtp_history (user_id, slot_index) values (auth.uid(), slot_index);
  end if;
  return slot_index;
end;
$function$;

CREATE OR REPLACE FUNCTION public.set_admin_role(_user_id uuid, _enabled boolean)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if auth.uid() is null or not public.has_role(auth.uid(), 'admin') then
    raise exception 'not_allowed';
  end if;
  if _user_id = auth.uid() then
    raise exception 'cannot_change_self';
  end if;
  if _enabled then
    if not exists (select 1 from public.profiles where id = _user_id) then
      raise exception 'user_not_found';
    end if;
    insert into public.user_roles (user_id, role) values (_user_id, 'admin') on conflict do nothing;
  else
    delete from public.user_roles where user_id = _user_id and role = 'admin';
  end if;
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
  if auth.uid() is not null then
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

CREATE OR REPLACE FUNCTION public.admin_can_delete_player(_user_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select auth.uid() is not null and _user_id <> auth.uid()
    and public.has_admin_perm('players:manage')
    and (not exists (select 1 from public.admin_members where user_id = _user_id)
         or public.has_admin_perm('system:supreme'))
$function$;

CREATE OR REPLACE FUNCTION public.admin_permission_ids()
 RETURNS text[]
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
  select array[
    'mtad:read','mtad:tvcn','mtad:orders','mtad:spin',
    'matvong:clues','matvong:spoiler','matvong:rumor','matvong:deduction','matvong:trace','matvong:rates',
    'kinhthuong:shops','kinhthuong:stock','kinhthuong:takeover','kinhthuong:tax',
    'cgc:offering','cgc:wheel','cgc:merit','cgc:quests','cgc:rates',
    'economy:ledger','economy:stipend','economy:exchange','economy:settlement','clans:supreme',
    'mod:posts','mod:violations','mod:sanctions',
    'roster:oc_review','roster:ranks','roster:factions','players:manage',
    'content:rules','content:map','content:docs','lots:supreme',
    'system:accounts','system:rbac','system:backup','system:logs','system:supreme'
  ]
$function$;

CREATE OR REPLACE FUNCTION public.admin_role_names()
 RETURNS text[]
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
  select array['Siêu QTV','QTV Thẩm án','QTV Nhiệm vụ','QTV Kinh thương','Kiểm duyệt viên (KDV)',
               'QTV Nhân sự & Chức sắc','QTV Nội dung & Bản đồ']
$function$;

CREATE OR REPLACE FUNCTION public.admin_state_key_perms(_key text)
 RETURNS text[]
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
  select case _key
    when 'lastReset' then array['matvong:trace']
    when 'mtadProfiles' then array['mtad:tvcn']
    when 'mtadOrders' then array['mtad:orders','mtad:spin']
    when 'rumors' then array['matvong:rumor']
    when 'deductions' then array['matvong:deduction']
    when 'traceActions' then array['matvong:trace']
    when 'clueOverrides' then array['matvong:clues']
    when 'customClues' then array['matvong:clues']
    when 'mvRates' then array['matvong:rates']
    when 'showPhuBac' then array['matvong:spoiler']
    when 'systemShops' then array['kinhthuong:shops','kinhthuong:stock','kinhthuong:takeover','kinhthuong:tax']
    when 'privateShops' then array['kinhthuong:shops','kinhthuong:tax']
    when 'cgcPlayers' then array['cgc:offering','cgc:wheel','cgc:merit']
    when 'cgcQuests' then array['cgc:quests']
    when 'tqtpWeights' then array['cgc:rates']
    when 'wallets' then array['economy:ledger','economy:stipend','economy:exchange']
    when 'ledgerTx' then array['economy:ledger','economy:stipend','economy:exchange']
    when 'settlements' then array['economy:settlement']
    when 'violations' then array['mod:violations','mod:sanctions']
    when 'postChecks' then array['mod:posts']
    when 'ocRoster' then array['roster:oc_review','roster:ranks','roster:factions']
    when 'siteNotices' then array['content:rules']
    when 'mapOverrides' then array['content:map']
    else array['system:backup']
  end
$function$;

CREATE OR REPLACE FUNCTION public.bank_now()
 RETURNS text
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  select to_char(now() at time zone 'Asia/Ho_Chi_Minh', 'HH24:MI:SS FMDD/FMMM/YYYY')
$function$;

CREATE OR REPLACE FUNCTION public.bank_offering_price(_name text)
 RETURNS TABLE(grp text, hb integer, cd integer)
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
  select v.grp, v.hb, v.cd from (values
    ('Dâng hoa','Bó hoa',3,20),('Dâng hoa','Lẵng hoa',6,40),('Dâng hoa','Tràng hoa',12,80),('Dâng hoa','Đàn hoa',22,150),
    ('Dâng hương','Hương trầm',1,10),('Dâng hương','Bình hương',3,25),('Dâng hương','Đỉnh hương',7,50),
    ('Dâng đèn','Đèn dầu',1,8),('Dâng đèn','Đăng sen',2,16),('Dâng đèn','Đăng cung',4,30),('Dâng đèn','Minh đăng',5,35),
    ('Cúng chay','Mâm quả thanh đạm',5,35),('Cúng chay','Trà tịnh',3,20),('Cúng chay','Mâm chay',12,90),
    ('Phẩm vật','Thư pháp',4,25),('Phẩm vật','Kinh quyển chép',4,35),('Phẩm vật','Ngọc giản',6,40),('Phẩm vật','Lụa gấm',7,50),
    ('Phẩm vật','Cẩm bào',9,80),('Phẩm vật','Khăn lễ',6,35),('Phẩm vật','Chuông khánh nhỏ',15,90),
    ('Lễ nhạc','Tụng niệm',5,0),('Lễ nhạc','Cổ cầm ca xướng',12,90)
  ) as v(grp, name, cd, hb) where v.name = _name
$function$;

CREATE OR REPLACE FUNCTION public.bank_pick(_data jsonb, _keys text[])
 RETURNS jsonb
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
  select coalesce(
    (select jsonb_object_agg(e.key, e.value)
       from jsonb_each(case when jsonb_typeof(_data) = 'object' then _data else '{}'::jsonb end) e
      where e.key = any(_keys)),
    '{}'::jsonb)
$function$;

CREATE OR REPLACE FUNCTION public.bank_tx_id(_prefix text)
 RETURNS text
 LANGUAGE sql
 SET search_path TO 'public'
AS $function$
  select _prefix || '_' || (extract(epoch from clock_timestamp()) * 1000)::bigint::text || '_' || substr(md5(random()::text), 1, 5)
$function$;

CREATE OR REPLACE FUNCTION public.bank_wallet_apply(_data jsonb, _key text, _delta numeric, _tx jsonb)
 RETURNS jsonb
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
  select jsonb_set(
    jsonb_set(
      coalesce(_data, '{}'::jsonb),
      '{assets}',
      '{"hb":0,"hk":0,"phuBac":0,"cd":0,"stipendHB":0,"deeds":0}'::jsonb
        || coalesce(case when jsonb_typeof(_data->'assets') = 'object' then _data->'assets' end, '{}'::jsonb)
        || jsonb_build_object(_key, coalesce((_data->'assets'->>_key)::numeric, 0) + _delta)
    ),
    '{transactions}',
    jsonb_build_array(_tx)
      || coalesce(case when jsonb_typeof(_data->'transactions') = 'array' then _data->'transactions' end, '[]'::jsonb)
  )
$function$;

CREATE OR REPLACE FUNCTION public.has_admin_perm(_perm text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select exists (
    select 1 from public.admin_members m
    join public.user_roles r on r.user_id = m.user_id and r.role = 'admin'
    where m.user_id = auth.uid() and m.active
      and (m.role_name = 'Siêu QTV' or 'system:supreme' = any(m.permissions) or _perm = any(m.permissions))
  )
$function$;

CREATE OR REPLACE FUNCTION public.has_any_admin_perm(_perms text[])
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select exists (
    select 1 from public.admin_members m
    join public.user_roles r on r.user_id = m.user_id and r.role = 'admin'
    where m.user_id = auth.uid() and m.active
      and (m.role_name = 'Siêu QTV' or 'system:supreme' = any(m.permissions) or m.permissions && _perms)
  )
$function$;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$function$;

CREATE OR REPLACE FUNCTION public.is_active_player()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.approved and not p.suspended
  )
$function$;

CREATE OR REPLACE FUNCTION public.is_admin_member()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select exists (
    select 1 from public.admin_members m
    join public.user_roles r on r.user_id = m.user_id and r.role = 'admin'
    where m.user_id = auth.uid() and m.active
  )
$function$;

CREATE OR REPLACE FUNCTION public.is_clan_member(_data jsonb)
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
      and (
        lower(_data->'head'->>'name') = p.username
        or lower(_data->'managerA'->>'name') = p.username
        or exists (
          select 1
          from jsonb_array_elements(
            case when jsonb_typeof(_data->'members') = 'array' then _data->'members' else '[]'::jsonb end
          ) m
          where lower(m->>'name') = p.username
        )
      )
  )
$function$;

CREATE OR REPLACE FUNCTION public.phh_matvong_defaults()
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select jsonb_build_object(
    'character', '', 'tokens', 5, 'hk', 500,
    'weekKey', public.phh_matvong_week_key(),
    'quotas', jsonb_build_object(
      'deleteClue', 1,
      'reduceByLvl', jsonb_build_object('Phong Văn', 3, 'Lược Vụ', 3, 'Phá Cục', 1),
      'postRumor', 1, 'invRumor', 2, 'deduction', 2
    ),
    'history', '[]'::jsonb,
    'rumorInvHistory', '[]'::jsonb
  );
$function$;

CREATE OR REPLACE FUNCTION public.site_admin_state_read()
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select jsonb_build_object('data', public.phh_admin_state_view(s.data), 'version', s.version)
  from public.site_states s where s.key = 'admin_state'
$function$;

CREATE OR REPLACE FUNCTION public.username_available(_username text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select not exists (select 1 from public.profiles where username = lower(trim(_username)))
$function$;

-- ===== Quyền gọi hàm =====
REVOKE ALL ON FUNCTION public.admin_assert_can_assign(_target uuid, _role text, _perms text[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_assert_can_assign(_target uuid, _role text, _perms text[]) TO service_role;
REVOKE ALL ON FUNCTION public.admin_grant(_username text, _display_name text, _role_name text, _permissions text[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_grant(_username text, _display_name text, _role_name text, _permissions text[]) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.admin_log_append(_entries jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_log_append(_entries jsonb) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.admin_log_clear() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_log_clear() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.admin_remove(_user_id uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_remove(_user_id uuid) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.admin_roster() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_roster() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.admin_set_active(_user_id uuid, _active boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_set_active(_user_id uuid, _active boolean) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.admin_update_member(_user_id uuid, _role_name text, _permissions text[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_update_member(_user_id uuid, _role_name text, _permissions text[]) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.bank_clan_deposit(_clan_id text, _amount integer, _note text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.bank_clan_deposit(_clan_id text, _amount integer, _note text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.bank_clan_pay_invoice(_clan_id text, _invoice_id text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.bank_clan_pay_invoice(_clan_id text, _invoice_id text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.bank_offering(_action text, _name text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.bank_offering(_action text, _name text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.bump_version() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.bump_version() TO anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.clans_before_update() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.clans_before_update() TO service_role;
REVOKE ALL ON FUNCTION public.grant_admin_by_username(_username text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.grant_admin_by_username(_username text) TO service_role;
REVOKE ALL ON FUNCTION public.lot_order_cancel(_order_id text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.lot_order_cancel(_order_id text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.lot_order_submit(_lot_id text, _buyer_type text, _buyer_name text, _clan_id text, _rep_name text, _pay_source text, _note text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.lot_order_submit(_lot_id text, _buyer_type text, _buyer_name text, _clan_id text, _rep_name text, _pay_source text, _note text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.matvong_admin_get_tokens(_user_id uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.matvong_admin_get_tokens(_user_id uuid) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.matvong_admin_set_tokens(_user_id uuid, _tokens integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.matvong_admin_set_tokens(_user_id uuid, _tokens integer) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.matvong_clear_history() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.matvong_clear_history() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.matvong_draw_clue(_entry jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.matvong_draw_clue(_entry jsonb) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.matvong_submit_deduction(_title text, _clues text, _content text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.matvong_submit_deduction(_title text, _clues text, _content text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.matvong_submit_rumor(_scope text, _content text, _overstep boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.matvong_submit_rumor(_scope text, _content text, _overstep boolean) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.matvong_submit_trace(_action text, _level text, _target text, _count integer, _reason text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.matvong_submit_trace(_action text, _level text, _target text, _count integer, _reason text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.phh_admin_state_view(_doc jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_admin_state_view(_doc jsonb) TO service_role;
REVOKE ALL ON FUNCTION public.phh_matvong_normalize(_state jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_matvong_normalize(_state jsonb) TO service_role;
REVOKE ALL ON FUNCTION public.phh_matvong_store_self(_state jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_matvong_store_self(_state jsonb) TO service_role;
REVOKE ALL ON FUNCTION public.phh_matvong_week_key() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_matvong_week_key() TO service_role;
REVOKE ALL ON FUNCTION public.profiles_before_update() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.profiles_before_update() TO service_role;
REVOKE ALL ON FUNCTION public.profiles_matvong_guard() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.profiles_matvong_guard() TO anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.roulette_admin_spin_matvong(_rumor_id text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.roulette_admin_spin_matvong(_rumor_id text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.roulette_admin_spin_mtad(_order_id text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.roulette_admin_spin_mtad(_order_id text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.roulette_clear_tqtp_history() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.roulette_clear_tqtp_history() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.roulette_get_settings() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.roulette_get_settings() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.roulette_investigate_matvong(_rumor_id text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.roulette_investigate_matvong(_rumor_id text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.roulette_reset_mv_rates() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.roulette_reset_mv_rates() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.roulette_reset_tqtp_weights() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.roulette_reset_tqtp_weights() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.roulette_set_mv_rates(_normal numeric, _overstep numeric) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.roulette_set_mv_rates(_normal numeric, _overstep numeric) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.roulette_set_tqtp_weights(_weights jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.roulette_set_tqtp_weights(_weights jsonb) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.roulette_spin_mv_demo(_overstep boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.roulette_spin_mv_demo(_overstep boolean) TO anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.roulette_spin_tqtp() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.roulette_spin_tqtp() TO anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.set_admin_role(_user_id uuid, _enabled boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.set_admin_role(_user_id uuid, _enabled boolean) TO service_role;
REVOKE ALL ON FUNCTION public.site_states_before_update() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.site_states_before_update() TO anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.admin_can_delete_player(_user_id uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_can_delete_player(_user_id uuid) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.admin_permission_ids() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_permission_ids() TO anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.admin_role_names() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_role_names() TO anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.admin_state_key_perms(_key text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_state_key_perms(_key text) TO anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.bank_now() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.bank_now() TO service_role;
REVOKE ALL ON FUNCTION public.bank_offering_price(_name text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.bank_offering_price(_name text) TO service_role;
REVOKE ALL ON FUNCTION public.bank_pick(_data jsonb, _keys text[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.bank_pick(_data jsonb, _keys text[]) TO service_role;
REVOKE ALL ON FUNCTION public.bank_tx_id(_prefix text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.bank_tx_id(_prefix text) TO service_role;
REVOKE ALL ON FUNCTION public.bank_wallet_apply(_data jsonb, _key text, _delta numeric, _tx jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.bank_wallet_apply(_data jsonb, _key text, _delta numeric, _tx jsonb) TO service_role;
REVOKE ALL ON FUNCTION public.has_admin_perm(_perm text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.has_admin_perm(_perm text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.has_any_admin_perm(_perms text[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.has_any_admin_perm(_perms text[]) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.has_role(_user_id uuid, _role app_role) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.has_role(_user_id uuid, _role app_role) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.is_active_player() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.is_active_player() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.is_admin_member() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.is_admin_member() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.is_clan_member(_data jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.is_clan_member(_data jsonb) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.phh_matvong_defaults() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_matvong_defaults() TO service_role;
REVOKE ALL ON FUNCTION public.site_admin_state_read() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.site_admin_state_read() TO anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.username_available(_username text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.username_available(_username text) TO anon, authenticated, service_role;

-- ===== Trigger =====
CREATE TRIGGER admin_private_states_before_update BEFORE UPDATE ON public.admin_private_states FOR EACH ROW EXECUTE FUNCTION bump_version();
CREATE TRIGGER clans_before_update BEFORE UPDATE ON public.clans FOR EACH ROW EXECUTE FUNCTION clans_before_update();
CREATE TRIGGER profiles_before_update BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION profiles_before_update();
CREATE TRIGGER profiles_matvong_guard BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION profiles_matvong_guard();
CREATE TRIGGER site_states_before_update BEFORE UPDATE ON public.site_states FOR EACH ROW EXECUTE FUNCTION site_states_before_update();

-- ===== Bảo mật theo dòng (RLS) =====
ALTER TABLE public.admin_invites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_private_states ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lot_catalog ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.phh_roulette_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.phh_tqtp_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_states ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read the admin roster" ON public.admin_members AS PERMISSIVE FOR SELECT TO authenticated
  USING (((user_id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_admin_member() AS is_admin_member)));
CREATE POLICY "Admins read private state" ON public.admin_private_states AS PERMISSIVE FOR SELECT TO authenticated
  USING (( SELECT has_admin_perm('system:logs'::text) AS has_admin_perm));
CREATE POLICY "Admins create clans" ON public.clans AS PERMISSIVE FOR INSERT TO authenticated
  WITH CHECK (( SELECT has_admin_perm('clans:supreme'::text) AS has_admin_perm));
CREATE POLICY "Admins delete clans" ON public.clans AS PERMISSIVE FOR DELETE TO authenticated
  USING (( SELECT has_admin_perm('clans:supreme'::text) AS has_admin_perm));
CREATE POLICY "Members and admins read clans" ON public.clans AS PERMISSIVE FOR SELECT TO authenticated
  USING ((( SELECT has_admin_perm('clans:supreme'::text) AS has_admin_perm) OR is_clan_member(data)));
CREATE POLICY "Members and admins update clans" ON public.clans AS PERMISSIVE FOR UPDATE TO authenticated
  USING ((( SELECT has_admin_perm('clans:supreme'::text) AS has_admin_perm) OR is_clan_member(data)))
  WITH CHECK ((( SELECT has_admin_perm('clans:supreme'::text) AS has_admin_perm) OR is_clan_member(data)));
CREATE POLICY "Players read their TQTP history" ON public.phh_tqtp_history AS PERMISSIVE FOR SELECT TO authenticated
  USING ((auth.uid() = user_id));
CREATE POLICY "Owners and admins read profiles" ON public.profiles AS PERMISSIVE FOR SELECT TO authenticated
  USING (((id = ( SELECT auth.uid() AS uid)) OR ( SELECT has_any_admin_perm(ARRAY['players:manage'::text, 'system:accounts'::text, 'system:rbac'::text]) AS has_any_admin_perm)));
CREATE POLICY "Owners and admins update profiles" ON public.profiles AS PERMISSIVE FOR UPDATE TO authenticated
  USING ((((id = ( SELECT auth.uid() AS uid)) AND approved AND (NOT suspended)) OR ( SELECT has_admin_perm('players:manage'::text) AS has_admin_perm)))
  WITH CHECK ((((id = ( SELECT auth.uid() AS uid)) AND approved AND (NOT suspended)) OR ( SELECT has_admin_perm('players:manage'::text) AS has_admin_perm)));
CREATE POLICY "Admins and players update site state" ON public.site_states AS PERMISSIVE FOR UPDATE TO authenticated
  USING ((( SELECT has_role(( SELECT auth.uid() AS uid), 'admin'::app_role) AS has_role) OR ((key = 'lot_market'::text) AND ( SELECT is_active_player() AS is_active_player))))
  WITH CHECK ((( SELECT has_role(( SELECT auth.uid() AS uid), 'admin'::app_role) AS has_role) OR ((key = 'lot_market'::text) AND ( SELECT is_active_player() AS is_active_player))));
CREATE POLICY "Signed-in users read site state" ON public.site_states AS PERMISSIVE FOR SELECT TO authenticated
  USING (((key <> 'admin_state'::text) OR ( SELECT is_admin_member() AS is_admin_member)));
CREATE POLICY "Visitors read site state" ON public.site_states AS PERMISSIVE FOR SELECT TO anon
  USING ((key <> 'admin_state'::text));
CREATE POLICY "Users read own roles, admins read all" ON public.user_roles AS PERMISSIVE FOR SELECT TO authenticated
  USING (((user_id = ( SELECT auth.uid() AS uid)) OR ( SELECT has_role(( SELECT auth.uid() AS uid), 'admin'::app_role) AS has_role)));

-- ===== Quyền trên bảng =====
REVOKE ALL ON public.admin_invites FROM PUBLIC, anon, authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.admin_invites TO anon;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.admin_invites TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.admin_invites TO service_role;
REVOKE ALL ON public.admin_members FROM PUBLIC, anon, authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.admin_members TO anon;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.admin_members TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.admin_members TO service_role;
REVOKE ALL ON public.admin_private_states FROM PUBLIC, anon, authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.admin_private_states TO anon;
GRANT MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE ON public.admin_private_states TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.admin_private_states TO service_role;
REVOKE ALL ON public.clans FROM PUBLIC, anon, authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.clans TO anon;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.clans TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.clans TO service_role;
REVOKE ALL ON public.lot_catalog FROM PUBLIC, anon, authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.lot_catalog TO anon;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.lot_catalog TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.lot_catalog TO service_role;
REVOKE ALL ON public.phh_roulette_settings FROM PUBLIC, anon, authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.phh_roulette_settings TO service_role;
REVOKE ALL ON public.phh_tqtp_history FROM PUBLIC, anon, authenticated;
GRANT MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE ON public.phh_tqtp_history TO anon;
GRANT MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE ON public.phh_tqtp_history TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.phh_tqtp_history TO service_role;
REVOKE ALL ON public.profiles FROM PUBLIC, anon, authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.profiles TO anon;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.profiles TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.profiles TO service_role;
REVOKE ALL ON public.site_states FROM PUBLIC, anon, authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.site_states TO anon;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.site_states TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.site_states TO service_role;
REVOKE ALL ON public.user_roles FROM PUBLIC, anon, authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.user_roles TO anon;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.user_roles TO authenticated;
GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON public.user_roles TO service_role;

-- Dữ liệu khởi tạo cần để trang chạy: bảng giá lô đất, cấu hình vòng quay, tài liệu dùng chung, lời mời quản trị viên đầu tiên.
-- Không gồm tài khoản và hồ sơ người chơi.

INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-nl-1a', 'NL-1A', 'Huyện Ngu Lương', 'Lô 1 · Thượng phẩm', '1', 'Đại Lộ · Thủy Vận Lộ', 2500);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-nl-1b', 'NL-1B', 'Huyện Ngu Lương', 'Lô 1 · Thượng phẩm', '1', 'Thủy Châu Lộ · sát Chợ Đông', 2500);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-nl-1c', 'NL-1C', 'Huyện Ngu Lương', 'Lô 1 · Thượng phẩm', '1', 'Bắc Lộ · Kính Hoa đài', 2500);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-nl-2a', 'NL-2A', 'Huyện Ngu Lương', 'Lô 2 · Trung phẩm', '2', 'Thủy Hoa Lộ · gần Ngọc Khuê các', 2000);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-nl-2b', 'NL-2B', 'Huyện Ngu Lương', 'Lô 2 · Trung phẩm', '2', 'Thủy Chiếu Lộ · khu dân cư', 2000);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-nl-3a', 'NL-3A', 'Huyện Ngu Lương', 'Lô 3 · Thứ phẩm', '3', 'Rìa Đông Bắc · Ngu Lương', 1800);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-nl-3b', 'NL-3B', 'Huyện Ngu Lương', 'Lô 3 · Thứ phẩm', '3', 'Cực Bắc · Thủy Hoa Lộ', 1800);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-th-1a', 'TH-1A', 'Huyện Tương Hoài', 'Lô 1 · Thượng phẩm', '1', 'Đại Lộ · Hội Viên Lộ', 2500);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-th-1b', 'TH-1B', 'Huyện Tương Hoài', 'Lô 1 · Thượng phẩm', '1', 'Bắc Lộ · gần Bách Hý lâu', 2500);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-th-1c', 'TH-1C', 'Huyện Tương Hoài', 'Lô 1 · Thượng phẩm', '1', 'Hội Bảo Lộ · trục trung tâm', 2500);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-th-2a', 'TH-2A', 'Huyện Tương Hoài', 'Lô 2 · Trung phẩm', '2', 'Hội Túy Lộ · gần Chợ Tây', 2000);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-th-2b', 'TH-2B', 'Huyện Tương Hoài', 'Lô 2 · Trung phẩm', '2', 'Hội Chức Lộ · ven sông', 2000);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-th-3a', 'TH-3A', 'Huyện Tương Hoài', 'Lô 3 · Thứ phẩm', '3', 'Rìa Tây Bắc · Tương Hoài', 1800);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-th-3b', 'TH-3B', 'Huyện Tương Hoài', 'Lô 3 · Thứ phẩm', '3', 'Rìa Tây · trên Đại Lộ', 1800);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-tk-1a', 'TK-1A', 'Huyện Từ Khê', 'Lô 1 · Thượng phẩm', '1', 'Đại Lộ · gần Hành chính', 2500);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-tk-1b', 'TK-1B', 'Huyện Từ Khê', 'Lô 1 · Thượng phẩm', '1', 'Kỳ Tê Lộ · mặt Đại Lộ', 2500);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-tk-2a', 'TK-2A', 'Huyện Từ Khê', 'Lô 2 · Trung phẩm', '2', 'Kỳ Tín Lộ · cụm Văn giáo', 2000);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-tk-2b', 'TK-2B', 'Huyện Từ Khê', 'Lô 2 · Trung phẩm', '2', 'Kỳ Khang Lộ · quanh Chợ Tây', 2000);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-tk-2c', 'TK-2C', 'Huyện Từ Khê', 'Lô 2 · Trung phẩm', '2', 'Nam Lộ · gần Hòa Thúy tự', 2000);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-tk-3a', 'TK-3A', 'Huyện Từ Khê', 'Lô 3 · Thứ phẩm', '3', 'Rìa Tây Nam · Từ Khê', 1800);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-tk-3b', 'TK-3B', 'Huyện Từ Khê', 'Lô 3 · Thứ phẩm', '3', 'Kỳ Ninh Lộ · khu ngoại vi', 1800);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-vx-1a', 'VX-1A', 'Huyện Vĩnh Xương', 'Lô 1 · Thượng phẩm', '1', 'Đại Lộ · Thái Tấn Lộ', 2500);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-vx-1b', 'VX-1B', 'Huyện Vĩnh Xương', 'Lô 1 · Thượng phẩm', '1', 'Thái Cử Lộ · mặt Đại Lộ', 2500);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-vx-2a', 'VX-2A', 'Huyện Vĩnh Xương', 'Lô 2 · Trung phẩm', '2', 'Thái Giang Lộ · KDC Bách Công', 2000);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-vx-2b', 'VX-2B', 'Huyện Vĩnh Xương', 'Lô 2 · Trung phẩm', '2', 'Thái Miên Lộ · gần Giáo Phường ty', 2000);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-vx-3a', 'VX-3A', 'Huyện Vĩnh Xương', 'Lô 3 · Thứ phẩm', '3', 'Rìa Đông · Vĩnh Xương', 1800);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-vx-3b', 'VX-3B', 'Huyện Vĩnh Xương', 'Lô 3 · Thứ phẩm', '3', 'Rìa Đông Nam · Nam Lộ', 1800);
INSERT INTO public.lot_catalog (lot_id, code, dist_name, tier_label, num, road, price_hb) VALUES ('p-vx-3c', 'VX-3C', 'Huyện Vĩnh Xương', 'Lô 3 · Thứ phẩm', '3', 'Nam Lộ · trục phía Nam', 1800);

INSERT INTO public.phh_roulette_settings (id, mv_normal, mv_overstep, tqtp_weights, updated_at) VALUES (1, 50, 90, '[12, 5, 4, 2, 1.5, 10, 7.5, 5, 0.5, 7, 5, 6, 3, 2, 1, 1]'::jsonb, '2026-12-26T05:02:19.554948+00:00');

INSERT INTO public.site_states (key, data) VALUES ('admin_state', '{"rumors": [{"id": "rm_1", "scope": "Hậu cung", "author": "Mẫu kiểm thử", "status": "Chờ duyệt", "content": "Có cung nhân trông thấy đèn sáng lạ tại Tây cung giờ Tý.", "overstep": false, "createdAt": "04:46:41 26/12/2026", "spinResult": "", "witnessGranted": false}], "wallets": [{"hb": 1200, "hk": 25, "id": "wl_1", "note": "Đã nhận bổng kỳ trước", "rank": "Tần (Tòng Tam phẩm)", "group": "Hậu cung", "ocName": "Thẩm Thanh Lan (Mẫu)", "stipendHB": 300}, {"hb": 850, "hk": 10, "id": "wl_2", "note": "", "rank": "Tri phủ (Tòng Tứ phẩm)", "group": "Quan viên", "ocName": "Lý Minh Hiên (Mẫu)", "stipendHB": 220}], "ledgerTx": [{"id": "tx_1", "time": "04:46:41 26/12/2026", "type": "Phát bổng lộc", "actor": "qtv_phh", "amount": 300, "ocName": "Thẩm Thanh Lan (Mẫu)", "reason": "Bổng lộc kỳ mẫu", "currency": "HB"}, {"id": "tx_2", "time": "04:46:41 26/12/2026", "type": "Thưởng nhiệm vụ", "actor": "qtv_phh", "amount": 10, "ocName": "Lý Minh Hiên (Mẫu)", "reason": "Thưởng suy luận đạt ngưỡng", "currency": "HK"}], "ocRoster": [{"id": "oc_1", "note": "Đủ điều kiện tham gia Mật Vọng Lệnh", "rank": "Tần · Tòng Tam phẩm", "ocName": "Thẩm Thanh Lan (Mẫu)", "faction": "Hậu cung", "approved": true, "mainline": true}, {"id": "oc_2", "note": "Thuộc bộ Hộ", "rank": "Tri phủ · Tòng Tứ phẩm", "ocName": "Lý Minh Hiên (Mẫu)", "faction": "Quan viên", "approved": true, "mainline": true}, {"id": "oc_3", "note": "Hồ sơ OC mới chờ KDV/Nhân sự duyệt", "rank": "Chờ phân phong", "ocName": "Trần Uyển Nghi (Mẫu)", "faction": "Thế gia", "approved": false, "mainline": false}], "cgcQuests": [{"id": "cq_1", "npc": "QTV NV", "type": "Quý nhân tương trợ I", "ocName": "Thẩm Thanh Lan (Mẫu)", "reward": "1 lượt quay + 50 HB", "status": "Đang thực hiện", "createdAt": "04:46:41 26/12/2026"}, {"id": "cq_2", "npc": "QTV NV", "type": "Cơ duyên kỳ ngộ (chức sắc cao hơn)", "ocName": "Lý Minh Hiên (Mẫu)", "reward": "1 Mật Vọng Lệnh", "status": "Chờ nghiệm thu", "createdAt": "04:46:41 26/12/2026"}], "lastReset": "Chưa thực hiện reset tuần (mốc 09:00 thứ Sáu)", "cgcPlayers": [{"id": "cp_1", "group": "Hậu cung", "merit": 120, "spins": 2, "ocName": "Thẩm Thanh Lan (Mẫu)", "lastNote": "Đã nộp minh chứng lễ vật hợp lệ tuần này.", "weeklyOfferings": 1, "offeringUnlocked": true}, {"id": "cp_2", "group": "Quan viên", "merit": 60, "spins": 1, "ocName": "Lý Minh Hiên (Mẫu)", "lastNote": "Chờ QTV NV mở khóa dâng hương.", "weeklyOfferings": 0, "offeringUnlocked": false}], "deductions": [{"id": "dd_1", "note": "Khớp manh mối Phong Văn #1", "score": 7.5, "title": "Suy luận về dấu chân tại ao sen", "author": "Mẫu kiểm thử", "status": "Chờ xác nhận", "rewardHK": 70, "createdAt": "04:46:41 26/12/2026", "validClue": true}], "mtadOrders": [{"id": "ord_101", "dbh": 106, "dck": 110, "reason": "Mạch diễn tranh chấp quyền lực tại bộ Hộ.", "status": "Chờ duyệt", "isRoyal": false, "targets": 1, "location": "Phủ quan Tam phẩm", "assassins": {"a1": 0, "a2": 0, "a3": 2, "a4": 0, "a5": 0, "a6": 0}, "createdAt": "04:46:41 26/12/2026", "requester": "Ẩn danh (Mẫu)", "spinResult": "", "targetName": "Mục tiêu mẫu — Triều thần", "privateNote": "Báo trước 24h · QTV công bố tối đa sau 12h."}], "postChecks": [{"id": "pc_1", "title": "Top đối thoại Ngự Hoa Viên", "valid": true, "ocName": "Thẩm Thanh Lan (Mẫu)", "status": "Hợp lệ", "reviewer": "qtv_phh", "createdAt": "04:46:41 26/12/2026", "wordCount": 850}], "violations": [{"id": "vl_1", "link": "", "time": "04:46:41 26/12/2026", "count": 1, "ocName": "Tài khoản mẫu A", "status": "Đang xử lý", "content": "Nộp thiếu bằng chứng khi đóng top", "penalty": "Nộp cho ĐTT 50K", "postUrl": "", "evidence": ""}], "customClues": [], "settlements": [{"id": "st_1", "note": "Chờ KDV xác nhận danh sách đóng top.", "period": "Kỳ kết toán mẫu (Thứ Sáu)", "status": "Đang đối soát", "totalHB": 300, "totalHK": 10, "closedAt": "Đang mở"}], "siteNotices": [{"id": "nt_1", "body": "Reset hoạt động lúc 00:00 thứ Sáu; xóa dấu vết reset lúc 09:00 thứ Sáu (giờ Việt Nam).", "title": "Lịch reset tuần Mật Vọng Lệnh", "pinned": true, "category": "Hệ thống", "updatedAt": "04:46:41 26/12/2026"}, {"id": "nt_2", "body": "Dâng hương tối đa 2 lễ/tuần (trần 100 công đức/lễ). Web không tích hợp tính năng xin xăm trực tiếp.", "title": "Lưu ý quy định Chính Giác Cung", "pinned": true, "category": "Quy định", "updatedAt": "04:46:41 26/12/2026"}], "systemShops": [{"id": "shop_vai", "fine": 0, "name": "Cẩm Tú Phường (Chưa đặt)", "items": [], "owner": "", "status": "Đang mở đăng ký", "revenue": 0, "category": "Vải", "ownerRestricted": false}, {"id": "shop_ts", "fine": 0, "name": "Kim Hoàn Các (Chưa đặt)", "items": [], "owner": "", "status": "Đang mở đăng ký", "revenue": 0, "category": "Trang sức", "ownerRestricted": false}, {"id": "shop_ngoc", "fine": 0, "name": "Bích Ngọc Đường (Chưa đặt)", "items": [], "owner": "", "status": "Đang mở đăng ký", "revenue": 0, "category": "Ngọc", "ownerRestricted": false}, {"id": "shop_tranh", "fine": 0, "name": "Đan Thanh Hiên (Chưa đặt)", "items": [], "owner": "", "status": "Đang mở đăng ký", "revenue": 0, "category": "Tranh", "ownerRestricted": false}, {"id": "shop_su", "fine": 0, "name": "Thanh Từ Phường (Chưa đặt)", "items": [], "owner": "", "status": "Đang mở đăng ký", "revenue": 0, "category": "Đồ sứ", "ownerRestricted": false}], "mapOverrides": [{"id": "mo_1", "area": "Nội Đình", "note": "Đón tiếp lễ vật & công đức theo lịch tuần.", "place": "Chính Giác Cung", "status": "Mở cửa bình thường"}, {"id": "mo_2", "area": "Nội Đình", "note": "Chỉ mở cho thiết triều & đại sự triều đình.", "place": "Thái Hòa Điện", "status": "Hạn chế (Nghi lễ)"}], "mtadProfiles": [{"id": "mp_1", "amve": 2, "bhdd": 860, "name": "Mục tiêu mẫu — Hoàng thất", "note": "Phủ Quận vương", "role": "Hoàng tử / Hậu duệ hoàng thất nam", "tusi": 0, "tvcn": 25, "royal": true, "thive": 0, "penalty": 0}, {"id": "mp_2", "amve": 1, "bhdd": 62, "name": "Mục tiêu mẫu — Triều thần", "note": "Phủ quan Tam phẩm", "role": "Quan viên / Công tử văn", "tusi": 0, "tvcn": 16, "royal": false, "thive": 2, "penalty": 0}], "privateShops": [], "traceActions": [], "clueOverrides": {}}'::jsonb);
INSERT INTO public.site_states (key, data) VALUES ('lot_market', '{}'::jsonb);

INSERT INTO public.admin_private_states (key, data, version, updated_at) VALUES ('main', '{"logs": []}'::jsonb, 9, '2026-12-26T05:02:33.600429+00:00');


-- ===== database/02_architecture_plans.sql =====
CREATE TABLE public.architecture_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  scope text NOT NULL CHECK (scope IN ('personal', 'clan')),
  owner_id uuid,
  clan_id text REFERENCES public.clans(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT '' CHECK (char_length(name) <= 80),
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  item_count integer NOT NULL DEFAULT 0,
  updated_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT architecture_plans_target CHECK (
    (scope = 'personal' AND owner_id IS NOT NULL AND clan_id IS NULL)
    OR (scope = 'clan' AND clan_id IS NOT NULL AND owner_id IS NULL)
  )
);

CREATE UNIQUE INDEX architecture_plans_owner_key ON public.architecture_plans (owner_id) WHERE scope = 'personal';
CREATE UNIQUE INDEX architecture_plans_clan_key ON public.architecture_plans (clan_id) WHERE scope = 'clan';

GRANT SELECT, INSERT, UPDATE, DELETE ON public.architecture_plans TO authenticated;
GRANT ALL ON public.architecture_plans TO service_role;

ALTER TABLE public.architecture_plans ENABLE ROW LEVEL SECURITY;

-- Gia chủ / Quản lý A of a clan document, for an approved, unsuspended player.
CREATE FUNCTION public.is_clan_manager(_data jsonb)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $$
  select exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.approved
      and not p.suspended
      and (
        lower(_data->'head'->>'name') = p.username
        or lower(_data->'managerA'->>'name') = p.username
      )
  )
$$;

-- Whether the caller may read (_write = false) or change (_write = true) a clan's plan.
CREATE FUNCTION public.clan_plan_access(_clan_id text, _write boolean)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $$
  select exists (
    select 1
    from public.clans c
    where c.id = _clan_id
      and (
        public.has_admin_perm('clans:supreme')
        or (case when _write then public.is_clan_manager(c.data) else public.is_clan_member(c.data) end)
      )
  )
$$;

-- The plans the caller can open, and which of them the caller may save.
CREATE FUNCTION public.architecture_plan_targets()
RETURNS jsonb
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $$
  select jsonb_build_object(
    'personal', (public.is_active_player() or public.is_admin_member()),
    'clans', coalesce((
      select jsonb_agg(
        jsonb_build_object(
          'id', c.id,
          'name', coalesce(nullif(c.data->>'name', ''), c.id),
          'canEdit', (public.has_admin_perm('clans:supreme') or public.is_clan_manager(c.data))
        ) order by c.data->>'name', c.id)
      from public.clans c
      where public.has_admin_perm('clans:supreme') or public.is_clan_member(c.data)
    ), '[]'::jsonb)
  )
$$;

REVOKE ALL ON FUNCTION public.is_clan_manager(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.is_clan_manager(jsonb) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.clan_plan_access(text, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.clan_plan_access(text, boolean) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.architecture_plan_targets() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.architecture_plan_targets() TO authenticated, service_role;

CREATE POLICY "Owners and clan members read plans" ON public.architecture_plans
  FOR SELECT TO authenticated
  USING (
    (scope = 'personal' AND owner_id = (select auth.uid()))
    OR (scope = 'clan' AND public.clan_plan_access(clan_id, false))
  );

CREATE POLICY "Owners and clan managers create plans" ON public.architecture_plans
  FOR INSERT TO authenticated
  WITH CHECK (
    (scope = 'personal' AND owner_id = (select auth.uid())
      AND (select public.is_active_player() or public.is_admin_member()))
    OR (scope = 'clan' AND public.clan_plan_access(clan_id, true))
  );

CREATE POLICY "Owners and clan managers update plans" ON public.architecture_plans
  FOR UPDATE TO authenticated
  USING (
    (scope = 'personal' AND owner_id = (select auth.uid())
      AND (select public.is_active_player() or public.is_admin_member()))
    OR (scope = 'clan' AND public.clan_plan_access(clan_id, true))
  )
  WITH CHECK (
    (scope = 'personal' AND owner_id = (select auth.uid())
      AND (select public.is_active_player() or public.is_admin_member()))
    OR (scope = 'clan' AND public.clan_plan_access(clan_id, true))
  );

CREATE POLICY "Owners and clan managers delete plans" ON public.architecture_plans
  FOR DELETE TO authenticated
  USING (
    (scope = 'personal' AND owner_id = (select auth.uid())
      AND (select public.is_active_player() or public.is_admin_member()))
    OR (scope = 'clan' AND public.clan_plan_access(clan_id, true))
  );

-- Keeps the target of a plan fixed, stamps who saved it and rejects malformed or oversized plans.
CREATE FUNCTION public.architecture_plans_before_write()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public'
AS $$
begin
  if tg_op = 'UPDATE' then
    new.id := old.id;
    new.scope := old.scope;
    new.owner_id := old.owner_id;
    new.clan_id := old.clan_id;
    new.created_at := old.created_at;
  end if;
  if jsonb_typeof(new.data) <> 'object'
     or jsonb_typeof(coalesce(new.data->'items', '[]'::jsonb)) <> 'array'
     or jsonb_typeof(coalesce(new.data->'ground', '{}'::jsonb)) <> 'object'
     or jsonb_typeof(coalesce(new.data->'zones', '{}'::jsonb)) <> 'object' then
    raise exception 'bad_plan';
  end if;
  if octet_length(new.data::text) > 400000 then
    raise exception 'plan_too_large';
  end if;
  new.item_count := jsonb_array_length(coalesce(new.data->'items', '[]'::jsonb));
  new.name := btrim(new.name);
  if auth.uid() is not null then new.updated_by := auth.uid(); end if;
  new.updated_at := now();
  return new;
end;
$$;

REVOKE ALL ON FUNCTION public.architecture_plans_before_write() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER architecture_plans_before_write
  BEFORE INSERT OR UPDATE ON public.architecture_plans
  FOR EACH ROW EXECUTE FUNCTION public.architecture_plans_before_write();
-- ===== database/03_tighten_table_grants.sql =====
REVOKE ALL ON public.admin_invites, public.admin_members, public.admin_private_states, public.clans, public.lot_catalog, public.phh_roulette_settings, public.phh_tqtp_history, public.profiles, public.site_states, public.user_roles FROM anon, authenticated;
REVOKE ALL ON public.architecture_plans FROM anon;

GRANT SELECT ON public.site_states TO anon;
GRANT SELECT, UPDATE ON public.site_states TO authenticated;
GRANT SELECT ON public.admin_members, public.admin_private_states, public.phh_tqtp_history, public.user_roles TO authenticated;
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.clans TO authenticated;

DROP POLICY "Players read their TQTP history" ON public.phh_tqtp_history;
CREATE POLICY "Players read their TQTP history" ON public.phh_tqtp_history FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()));
-- ===== database/04_lovable_auth.sql =====
-- Tài khoản do Lovable Auth quản lý: hồ sơ được tạo từ máy chủ khi đăng nhập, không còn trigger trên auth.users.

-- Creates the profile of a newly signed-in account. Called only by server code with the service role.
CREATE FUNCTION public.phh_provision_user(_user_id uuid, _email text, _name text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  uname text := 'user_' || left(replace(_user_id::text, '-', ''), 16);
  invited boolean;
begin
  if _user_id is null then raise exception 'not_allowed'; end if;
  if exists (select 1 from public.profiles where id = _user_id) then return; end if;
  invited := coalesce(trim(_email), '') <> ''
    and exists (select 1 from public.admin_invites where lower(email) = lower(trim(_email)));
  insert into public.profiles (id, username, approved, data)
  values (_user_id, uname, invited, '{}'::jsonb)
  on conflict (id) do nothing;
  if invited then
    insert into public.user_roles (user_id, role) values (_user_id, 'admin') on conflict do nothing;
    insert into public.admin_members (user_id, role_name, display_name, permissions)
    values (_user_id, 'Siêu QTV', coalesce(nullif(left(trim(_name), 120), ''), uname), public.admin_permission_ids())
    on conflict do nothing;
  end if;
end;
$function$;
REVOKE ALL ON FUNCTION public.phh_provision_user(_user_id uuid, _email text, _name text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_provision_user(_user_id uuid, _email text, _name text) TO service_role;

-- True while the account still carries the automatic username, i.e. its character sheet was never sent.
CREATE FUNCTION public.phh_is_auto_username(_username text)
 RETURNS boolean
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
  select _username ~ '^user_[0-9a-f]{16}$'
$function$;

-- Sends the signed-in account's character sheet once: picks the username and fills the profile.
CREATE FUNCTION public.profile_register(_username text, _meta jsonb)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  uid uuid := auth.uid();
  meta jsonb := case when jsonb_typeof(_meta) = 'object' then _meta else '{}'::jsonb end;
  uname text := lower(trim(coalesce(_username, '')));
  own public.profiles%rowtype;
begin
  if uid is null then raise exception 'not_allowed'; end if;
  select * into own from public.profiles where id = uid for update;
  if not found then raise exception 'profile_missing'; end if;
  if not public.phh_is_auto_username(own.username) then raise exception 'already_registered'; end if;
  if uname !~ '^[a-z0-9_.-]{3,32}$' or public.phh_is_auto_username(uname) then raise exception 'bad_username'; end if;
  if exists (select 1 from public.profiles where username = uname and id <> uid) then
    raise exception 'username_taken';
  end if;
  perform set_config('phh.admin_op', '1', true);
  update public.profiles
    set username = uname,
        data = own.data || jsonb_strip_nulls(jsonb_build_object(
          'identity', left(meta->>'identity', 120),
          'quote', left(meta->>'quote', 600),
          'rank', left(meta->>'rank', 120),
          'route', left(meta->>'route', 40),
          'faction', left(meta->>'faction', 40),
          'facebookUrl', left(meta->>'facebookUrl', 300),
          'avatarPreset', left(meta->>'avatarPreset', 40)
        ))
    where id = uid;
  perform set_config('phh.admin_op', '', true);
  update public.admin_members
    set display_name = coalesce(nullif(left(meta->>'identity', 120), ''), uname), updated_at = now()
    where user_id = uid and display_name = own.username;
  return uname;
end;
$function$;
REVOKE ALL ON FUNCTION public.profile_register(_username text, _meta jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.profile_register(_username text, _meta jsonb) TO authenticated, service_role;

-- ===== database/05_clan_bank_permissions.sql =====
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

-- ===== database/06_clan_manager_by_account.sql =====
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
-- ===== database/07_clan_member_deposit.sql =====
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
  -- Every member of the clan may contribute from their own wallet.
  if not admin and not public.is_clan_member(c.data) then raise exception 'not_allowed'; end if;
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
$function$;

-- ===== database/08_clan_withdraw_to_wallet.sql =====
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
  -- 'withdraw' pays the approved amount into the requester's own wallet.
  if _kind is null or _kind not in ('add', 'sub', 'withdraw') or item = '' then raise exception 'bad_request'; end if;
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
  if kind = 'withdraw' and rp.id = uid then
    result := result || jsonb_build_object('profile', jsonb_build_object('id', rp.id, 'username', rp.username, 'data', rp.data,
      'suspended', rp.suspended, 'approved', rp.approved, 'version', rp.version));
  end if;
  return result;
end;
$function$;
