-- Nhiệm vụ, hint ẩn và thiết bị nhận thông báo. Các bảng chỉ dùng được qua hàm quest_* / push_*.
CREATE TABLE public.quests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL CHECK (length(title) BETWEEN 1 AND 160),
  content text NOT NULL CHECK (length(content) BETWEEN 1 AND 6000),
  kind text NOT NULL CHECK (kind IN ('main', 'side', 'hint')),
  reward_hk integer NOT NULL DEFAULT 0 CHECK (reward_hk BETWEEN 0 AND 1000000),
  auto_assign boolean NOT NULL DEFAULT false,
  created_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE public.quest_assignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  quest_id uuid NOT NULL REFERENCES public.quests(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'completed')),
  source text NOT NULL DEFAULT 'manual' CHECK (source IN ('manual', 'auto', 'random')),
  assigned_by uuid,
  assigned_at timestamptz NOT NULL DEFAULT now(),
  responded_at timestamptz,
  completed_at timestamptz,
  decline_resolved_at timestamptz,
  push_sent_at timestamptz
);
-- A player holds a quest at most once; one they declined may be offered again.
CREATE UNIQUE INDEX quest_assignments_held_key ON public.quest_assignments (quest_id, user_id) WHERE status <> 'declined';
CREATE INDEX quest_assignments_quest_idx ON public.quest_assignments (quest_id);
CREATE INDEX quest_assignments_user_idx ON public.quest_assignments (user_id, assigned_at DESC);
CREATE TABLE public.quest_rewards (
  assignment_id uuid PRIMARY KEY REFERENCES public.quest_assignments(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  amount_hk integer NOT NULL,
  tx_id text,
  paid_by uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX quest_rewards_user_idx ON public.quest_rewards (user_id);
CREATE TABLE public.push_subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  endpoint text NOT NULL UNIQUE,
  p256dh text NOT NULL,
  auth text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX push_subscriptions_user_idx ON public.push_subscriptions (user_id);

REVOKE ALL ON public.quests, public.quest_assignments, public.quest_rewards, public.push_subscriptions FROM PUBLIC, anon, authenticated;
GRANT ALL ON public.quests, public.quest_assignments, public.quest_rewards, public.push_subscriptions TO service_role;
ALTER TABLE public.quests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quest_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quest_rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.push_subscriptions ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.admin_permission_ids()
 RETURNS text[] LANGUAGE sql IMMUTABLE SET search_path TO 'public'
AS $function$
  select array[
    'mtad:read','mtad:tvcn','mtad:orders','mtad:spin',
    'matvong:clues','matvong:spoiler','matvong:rumor','matvong:deduction','matvong:trace','matvong:rates',
    'kinhthuong:shops','kinhthuong:stock','kinhthuong:takeover','kinhthuong:tax',
    'cgc:offering','cgc:wheel','cgc:merit','cgc:quests','cgc:rates','quests:manage',
    'economy:ledger','economy:stipend','economy:exchange','economy:settlement','clans:supreme',
    'mod:posts','mod:violations','mod:sanctions',
    'roster:oc_review','roster:ranks','roster:factions','players:manage',
    'content:rules','content:map','content:docs','lots:supreme',
    'system:accounts','system:rbac','system:backup','system:logs','system:supreme'
  ]
$function$;

-- ===== Tự giao nhiệm vụ chính khi hồ sơ được duyệt =====
CREATE FUNCTION public.phh_assign_auto_quests()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  insert into public.quest_assignments (quest_id, user_id, source, assigned_by)
  select q.id, new.id, 'auto', auth.uid() from public.quests q
   where q.kind = 'main' and q.auto_assign
     and not exists (select 1 from public.quest_assignments a where a.quest_id = q.id and a.user_id = new.id);
  return null;
end;
$function$;
REVOKE ALL ON FUNCTION public.phh_assign_auto_quests() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER profiles_auto_quests AFTER UPDATE ON public.profiles
  FOR EACH ROW WHEN (new.approved AND NOT old.approved) EXECUTE FUNCTION public.phh_assign_auto_quests();

-- ===== Người chơi =====
CREATE FUNCTION public.quest_my_list()
 RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if auth.uid() is null then raise exception 'not_allowed'; end if;
  if not public.is_active_player() then return '{"active": false, "items": []}'::jsonb; end if;
  return jsonb_build_object('active', true, 'items', coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', a.id, 'kind', q.kind, 'status', a.status, 'rewardHK', q.reward_hk,
      -- A hint stays sealed until its player accepts it.
      'title', case when q.kind = 'hint' and a.status = 'pending' then null else q.title end,
      'content', case when q.kind = 'hint' and a.status = 'pending' then null else q.content end,
      'assignedAt', a.assigned_at, 'completedAt', a.completed_at) order by a.assigned_at desc, a.id)
    from public.quest_assignments a join public.quests q on q.id = a.quest_id
    where a.user_id = auth.uid() and a.status <> 'declined'), '[]'::jsonb));
end;
$function$;

CREATE FUNCTION public.quest_respond(_assignment_id uuid, _accept boolean)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare k text;
begin
  if auth.uid() is null or not public.is_active_player() then raise exception 'not_allowed'; end if;
  select q.kind into k from public.quest_assignments a join public.quests q on q.id = a.quest_id
   where a.id = _assignment_id and a.user_id = auth.uid() and a.status = 'pending' for update of a;
  if not found then raise exception 'unknown_assignment'; end if;
  if not coalesce(_accept, false) and k <> 'hint' then raise exception 'not_allowed'; end if;
  update public.quest_assignments
     set status = case when _accept then 'accepted' else 'declined' end, responded_at = now()
   where id = _assignment_id;
  return public.quest_my_list();
end;
$function$;

-- ===== QTV =====
CREATE FUNCTION public.quest_admin_overview()
 RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if not public.has_admin_perm('quests:manage') then raise exception 'not_allowed'; end if;
  return jsonb_build_object(
    'quests', coalesce((select jsonb_agg(jsonb_build_object(
        'id', q.id, 'title', q.title, 'content', q.content, 'kind', q.kind, 'rewardHK', q.reward_hk,
        'auto', q.auto_assign, 'createdAt', q.created_at) order by q.created_at desc, q.id) from public.quests q), '[]'::jsonb),
    'players', coalesce((select jsonb_agg(jsonb_build_object(
        'id', p.id, 'username', p.username,
        'identity', coalesce(nullif(trim(p.data->>'identity'), ''), p.username),
        'faction', coalesce(p.data->>'faction', ''),
        'canReceive', p.approved and not p.suspended,
        'push', exists (select 1 from public.push_subscriptions s where s.user_id = p.id)) order by p.username)
      from public.profiles p), '[]'::jsonb),
    'assignments', coalesce((select jsonb_agg(jsonb_build_object(
        'id', a.id, 'questId', a.quest_id, 'userId', a.user_id, 'status', a.status, 'source', a.source,
        'assignedAt', a.assigned_at, 'respondedAt', a.responded_at, 'completedAt', a.completed_at,
        'declineOpen', a.status = 'declined' and a.decline_resolved_at is null) order by a.assigned_at desc, a.id)
      from public.quest_assignments a), '[]'::jsonb));
end;
$function$;

CREATE FUNCTION public.quest_send(_quest_id uuid, _user_ids uuid[])
 RETURNS uuid[] LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  ids uuid[] := coalesce(_user_ids, '{}');
  sent uuid[];
begin
  if not public.has_admin_perm('quests:manage') then raise exception 'not_allowed'; end if;
  perform 1 from public.quests where id = _quest_id for update;
  if not found then raise exception 'unknown_quest'; end if;
  if exists (select 1 from unnest(ids) u where not exists (
      select 1 from public.profiles p where p.id = u and p.approved and not p.suspended)) then
    raise exception 'unknown_player';
  end if;
  with added as (
    insert into public.quest_assignments (quest_id, user_id, source, assigned_by)
    select distinct _quest_id, u, 'manual', auth.uid() from unnest(ids) u
    on conflict (quest_id, user_id) where status <> 'declined' do nothing
    returning user_id)
  select coalesce(array_agg(user_id), '{}') into sent from added;
  -- A declined hint handed on by hand needs no further action.
  if cardinality(sent) > 0 then
    update public.quest_assignments set decline_resolved_at = now()
     where quest_id = _quest_id and status = 'declined' and decline_resolved_at is null;
  end if;
  return sent;
end;
$function$;

CREATE FUNCTION public.quest_create(_title text, _content text, _kind text, _reward integer, _auto boolean, _user_ids uuid[])
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  t text := trim(coalesce(_title, ''));
  c text := trim(coalesce(_content, ''));
  qid uuid;
begin
  if not public.has_admin_perm('quests:manage') then raise exception 'not_allowed'; end if;
  if t = '' or length(t) > 160 or c = '' or length(c) > 6000
     or _kind is null or _kind not in ('main', 'side', 'hint') then raise exception 'bad_quest'; end if;
  if _reward is null or _reward < 0 or _reward > 1000000 then raise exception 'bad_amount'; end if;
  insert into public.quests (title, content, kind, reward_hk, auto_assign, created_by)
  values (t, c, _kind, _reward, coalesce(_auto, false) and _kind <> 'side', auth.uid()) returning id into qid;
  return jsonb_build_object('id', qid, 'sent', to_jsonb(public.quest_send(qid, _user_ids)));
end;
$function$;

CREATE FUNCTION public.quest_set_auto(_quest_id uuid, _auto boolean)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if not public.has_admin_perm('quests:manage') then raise exception 'not_allowed'; end if;
  update public.quests set auto_assign = coalesce(_auto, false) where id = _quest_id and kind <> 'side';
  if not found then raise exception 'unknown_quest'; end if;
end;
$function$;

CREATE FUNCTION public.quest_delete(_quest_id uuid)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if not public.has_admin_perm('quests:manage') then raise exception 'not_allowed'; end if;
  perform 1 from public.quests where id = _quest_id for update;
  if not found then raise exception 'unknown_quest'; end if;
  perform 1 from public.quest_assignments where quest_id = _quest_id for update;
  if exists (select 1 from public.quest_assignments where quest_id = _quest_id and status = 'completed') then
    raise exception 'quest_has_rewards';
  end if;
  delete from public.quests where id = _quest_id;
end;
$function$;

CREATE FUNCTION public.quest_withdraw(_assignment_id uuid)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if not public.has_admin_perm('quests:manage') then raise exception 'not_allowed'; end if;
  delete from public.quest_assignments where id = _assignment_id and status in ('pending', 'accepted');
  if not found then raise exception 'unknown_assignment'; end if;
end;
$function$;

CREATE FUNCTION public.quest_decline_dismiss(_assignment_id uuid)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if not public.has_admin_perm('quests:manage') then raise exception 'not_allowed'; end if;
  update public.quest_assignments set decline_resolved_at = now()
   where id = _assignment_id and status = 'declined' and decline_resolved_at is null;
  if not found then raise exception 'unknown_assignment'; end if;
end;
$function$;

-- Hands a declined hint to a random player who has never been offered it.
CREATE FUNCTION public.quest_hint_reroll(_assignment_id uuid)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  qid uuid;
  picked public.profiles;
begin
  if not public.has_admin_perm('quests:manage') then raise exception 'not_allowed'; end if;
  select a.quest_id into qid from public.quest_assignments a join public.quests q on q.id = a.quest_id
   where a.id = _assignment_id and a.status = 'declined' and a.decline_resolved_at is null and q.kind = 'hint'
   for update;
  if not found then raise exception 'unknown_assignment'; end if;
  select p.* into picked from public.profiles p
   where p.approved and not p.suspended
     and not exists (select 1 from public.quest_assignments a where a.quest_id = qid and a.user_id = p.id)
   order by random() limit 1;
  if not found then raise exception 'no_candidate'; end if;
  insert into public.quest_assignments (quest_id, user_id, source, assigned_by) values (qid, picked.id, 'random', auth.uid());
  update public.quest_assignments set decline_resolved_at = now() where id = _assignment_id;
  return jsonb_build_object('userId', picked.id, 'identity', coalesce(nullif(trim(picked.data->>'identity'), ''), picked.username));
end;
$function$;

-- Draws a free hint from the pool for one player; false when none is left for them.
CREATE FUNCTION public.quest_random_hint(_user_id uuid)
 RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare qid uuid;
begin
  if not public.has_any_admin_perm(array['quests:manage', 'players:manage']) then raise exception 'not_allowed'; end if;
  if not exists (select 1 from public.profiles where id = _user_id and approved and not suspended) then
    raise exception 'unknown_player';
  end if;
  -- One draw at a time, so two players never get the same hint.
  perform pg_advisory_xact_lock(hashtext('phh-hint-pool'));
  select q.id into qid from public.quests q
   where q.kind = 'hint' and q.auto_assign
     and not exists (select 1 from public.quest_assignments a
       where a.quest_id = q.id and (a.status <> 'declined' or a.user_id = _user_id))
   order by random() limit 1 for update;
  if not found then return false; end if;
  insert into public.quest_assignments (quest_id, user_id, source, assigned_by) values (qid, _user_id, 'random', auth.uid());
  update public.quest_assignments set decline_resolved_at = now()
   where quest_id = qid and status = 'declined' and decline_resolved_at is null;
  return true;
end;
$function$;

-- Marks an accepted quest complete and pays its reward; the reward row makes a second payment impossible.
CREATE FUNCTION public.quest_complete(_assignment_id uuid)
 RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
declare
  a public.quest_assignments;
  q public.quests;
  p public.profiles;
  tx text;
  note text;
begin
  if not public.has_admin_perm('quests:manage') then raise exception 'not_allowed'; end if;
  select * into a from public.quest_assignments where id = _assignment_id for update;
  if not found then raise exception 'unknown_assignment'; end if;
  if a.status = 'completed' then raise exception 'already_completed'; end if;
  if a.status <> 'accepted' then raise exception 'not_accepted'; end if;
  select * into q from public.quests where id = a.quest_id;
  if q.reward_hk > 0 then tx := public.bank_tx_id('ptx'); end if;
  insert into public.quest_rewards (assignment_id, user_id, amount_hk, tx_id, paid_by)
  values (a.id, a.user_id, q.reward_hk, tx, auth.uid());
  update public.quest_assignments set status = 'completed', completed_at = now() where id = a.id;
  if q.reward_hk = 0 then return jsonb_build_object('rewardHK', 0); end if;
  note := 'Thưởng nhiệm vụ: ' || q.title;
  perform set_config('phh.bank_op', '1', true);
  update public.profiles
     set data = public.bank_wallet_apply(data, 'hk', q.reward_hk, jsonb_build_object(
       'id', tx, 'time', public.bank_now(), 'currency', 'HK', 'amount', q.reward_hk,
       'category', 'Thưởng nhiệm vụ', 'type', 'Thưởng nhiệm vụ', 'reason', note, 'note', note))
   where id = a.user_id returning * into p;
  perform set_config('phh.bank_op', '', true);
  if p.id <> auth.uid() and not public.has_admin_perm('players:manage') then
    return jsonb_build_object('rewardHK', q.reward_hk);
  end if;
  return jsonb_build_object('rewardHK', q.reward_hk, 'profile', jsonb_build_object('id', p.id, 'username', p.username,
    'data', p.data, 'suspended', p.suspended, 'approved', p.approved, 'version', p.version));
end;
$function$;

-- ===== Thiết bị nhận thông báo =====
CREATE FUNCTION public.push_subscribe(_endpoint text, _p256dh text, _auth text)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
begin
  if auth.uid() is null or not exists (select 1 from public.profiles where id = auth.uid()) then
    raise exception 'not_allowed';
  end if;
  -- The server posts to this address, so only the browsers' own push services are accepted.
  if _endpoint is null or length(_endpoint) > 2000
     or _endpoint !~ '^https://([a-z0-9-]+\.)*(googleapis\.com|push\.services\.mozilla\.com|push\.apple\.com|notify\.windows\.com)/'
     or coalesce(_p256dh, '') !~ '^[A-Za-z0-9_=-]{60,120}$' or coalesce(_auth, '') !~ '^[A-Za-z0-9_=-]{16,40}$' then
    raise exception 'bad_subscription';
  end if;
  insert into public.push_subscriptions (user_id, endpoint, p256dh, auth) values (auth.uid(), _endpoint, _p256dh, _auth)
  on conflict (endpoint) do update
    set user_id = excluded.user_id, p256dh = excluded.p256dh, auth = excluded.auth, updated_at = now();
end;
$function$;

CREATE FUNCTION public.push_unsubscribe(_endpoint text)
 RETURNS void LANGUAGE sql SECURITY DEFINER SET search_path TO 'public'
AS $function$
  delete from public.push_subscriptions where endpoint = _endpoint and user_id = auth.uid()
$function$;

REVOKE ALL ON FUNCTION public.phh_assign_auto_quests() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.quest_my_list() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_my_list() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_respond(uuid, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_respond(uuid, boolean) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_admin_overview() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_admin_overview() TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_send(uuid, uuid[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_send(uuid, uuid[]) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_create(text, text, text, integer, boolean, uuid[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_create(text, text, text, integer, boolean, uuid[]) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_set_auto(uuid, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_set_auto(uuid, boolean) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_delete(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_delete(uuid) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_withdraw(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_withdraw(uuid) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_decline_dismiss(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_decline_dismiss(uuid) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_hint_reroll(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_hint_reroll(uuid) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_random_hint(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_random_hint(uuid) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.quest_complete(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.quest_complete(uuid) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.push_subscribe(text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.push_subscribe(text, text, text) TO authenticated, service_role;
REVOKE ALL ON FUNCTION public.push_unsubscribe(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.push_unsubscribe(text) TO authenticated, service_role;
