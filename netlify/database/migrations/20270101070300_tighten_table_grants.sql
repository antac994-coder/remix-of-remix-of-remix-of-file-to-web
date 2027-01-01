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