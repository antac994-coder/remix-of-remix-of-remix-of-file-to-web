/*
# Phủ Hách Hòa — tighten table grants (migration 4 of 18)

1. Purpose
- Replaces the broad initial grants on the base tables with the least-privilege set the
  application actually uses, so the anon Data API cannot reach private tables.

2. Security changes
- Revokes ALL from `anon` and `authenticated` on the base tables, and from `anon` on
  `architecture_plans`.
- Re-grants only what the app needs:
  - `site_states`: SELECT to `anon` (public site content), SELECT+UPDATE to `authenticated`.
  - Read-only to `authenticated`: admin_members, admin_private_states, phh_tqtp_history,
    user_roles.
  - `profiles`: SELECT+UPDATE to `authenticated` (profile data is written via SECURITY
    DEFINER functions and server code).
  - `clans`: full CRUD to `authenticated`.
- Replaces the TQTP history SELECT policy so a player only reads their own rows.

3. Notes
- Applied verbatim from the project's shipped migration set; safe to re-run.
*/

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
