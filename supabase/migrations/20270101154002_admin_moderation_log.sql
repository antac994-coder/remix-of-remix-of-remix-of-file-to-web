/*
# Admin moderation audit log

1. Purpose
- Record every approval/revocation and lock/unlock action an admin performs from
  the admin page (/quan-tri), so moderation history is preserved and reviewable.
2. New Tables
- `admin_moderation_log`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `actor_id` (uuid, not null) — the admin who performed the action
  - `target_id` (uuid, not null) — the profile that was acted upon
  - `action` (text, not null) — 'approve', 'unapprove', 'suspend', or 'unsuspend'
  - `created_at` (timestamptz, not null, default now())
  - Foreign keys to `profiles(id)` with ON DELETE CASCADE (log entries go away
    with the profile; the log never blocks account deletion).
  - Index on (created_at DESC) for newest-first listing.
3. Security
- RLS enabled. SELECT allowed only to authenticated users who currently hold the
  `players:manage` admin permission (via has_admin_perm). INSERT policy accepts
  only rows where actor_id = auth.uid() AND the action is one of the four known
  values — callers cannot forge entries as someone else or invent actions.
  No UPDATE, no DELETE policy: entries are immutable through the Data API.
- Grants: SELECT + INSERT (column-restricted to actor_id, target_id, action) to
  `authenticated` only. REVOKE ALL from PUBLIC and anon.
- All real authority still flows through has_admin_perm('players:manage') and the
  existing RLS on profiles — the log records successful actions only, because
  the admin page writes entries right after a confirmed profile update.
4. Notes
- Idempotent: CREATE TABLE IF NOT EXISTS, drop-first policies. Safe to re-run.
*/

CREATE TABLE IF NOT EXISTS public.admin_moderation_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  target_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  action text NOT NULL CHECK (action IN ('approve', 'unapprove', 'suspend', 'unsuspend')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS admin_moderation_log_recent ON public.admin_moderation_log (created_at DESC);

ALTER TABLE public.admin_moderation_log ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.admin_moderation_log FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.admin_moderation_log TO authenticated;
GRANT INSERT (actor_id, target_id, action) ON public.admin_moderation_log TO authenticated;

DROP POLICY IF EXISTS "Moderators read the moderation log" ON public.admin_moderation_log;
CREATE POLICY "Moderators read the moderation log"
ON public.admin_moderation_log FOR SELECT
TO authenticated
USING (public.has_admin_perm('players:manage'));

DROP POLICY IF EXISTS "Moderators append own moderation entries" ON public.admin_moderation_log;
CREATE POLICY "Moderators append own moderation entries"
ON public.admin_moderation_log FOR INSERT
TO authenticated
WITH CHECK (
  actor_id = auth.uid()
  AND actor_id <> target_id
  AND public.has_admin_perm('players:manage')
  AND action IN ('approve', 'unapprove', 'suspend', 'unsuspend')
);
