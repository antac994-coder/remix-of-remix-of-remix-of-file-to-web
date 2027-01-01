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
