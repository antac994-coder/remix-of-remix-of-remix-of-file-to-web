/*
# Marriage review queue (hôn thư)

1. Modified table `phh_player_submissions`
- Add kind 'marriage' to the allowed kinds (recreate the kind check constraint).
- Add two optional integer columns so staff can see the claimed evidence at a glance:
  - `rp_comments`: valid roleplay comment count claimed by the couple (0..9999).
  - `interact_comments`: direct-interaction comment count claimed by the couple (0..9999).

2. Modified functions
- `phh_submission_staff(text)`: marriage requests are reviewed by holders of `players:manage`.
- `phh_submission_list(text)`: returns the two new count columns.
- `phh_submission_add(text,text,text,text,integer,integer)`: two extra arguments; marriage
  requests must carry both counts (0..9999). Other kinds ignore them.

3. Security
- No new grants; the existing authenticated EXECUTE grant on list/add stays. add keeps its
  revoked-from-PUBLIC state, so the extra arguments change nothing for anon access.

4. Notes
- Comment counts are claimed by the submitting player and verified by staff; the web does
  not count comments automatically.
*/

ALTER TABLE public.phh_player_submissions DROP CONSTRAINT phh_player_submissions_kind_check;
ALTER TABLE public.phh_player_submissions
  ADD CONSTRAINT phh_player_submissions_kind_check CHECK (kind IN ('violation', 'commerce', 'marriage'));

ALTER TABLE public.phh_player_submissions
  ADD COLUMN rp_comments integer CHECK (rp_comments BETWEEN 0 AND 9999),
  ADD COLUMN interact_comments integer CHECK (interact_comments BETWEEN 0 AND 9999);

CREATE OR REPLACE FUNCTION public.phh_submission_staff(_kind text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path to 'public'
AS $$
  SELECT CASE _kind
    WHEN 'violation' THEN public.has_admin_perm('mod:violations')
    WHEN 'commerce' THEN public.has_admin_perm('kinhthuong:shops')
    WHEN 'marriage' THEN public.has_admin_perm('players:manage')
    ELSE false
  END
$$;

CREATE OR REPLACE FUNCTION public.phh_submission_list(_kind text)
RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path to 'public'
AS $$
  SELECT jsonb_build_object(
    'staff', public.phh_submission_staff(_kind),
    'canSubmit', public.is_active_player(),
    'items', coalesce((
      SELECT jsonb_agg(to_jsonb(item) ORDER BY item.created_at DESC)
      FROM (
        SELECT s.id, p.username AS player, s.title, s.body, s.link, s.status, s.review,
               s.rp_comments, s.interact_comments, s.created_at, s.reviewed_at
        FROM public.phh_player_submissions s JOIN public.profiles p ON p.id = s.player_id
        WHERE s.kind = _kind
          AND (public.phh_submission_staff(_kind) OR (public.is_active_player() AND s.player_id = auth.uid()))
        ORDER BY (s.status = 'pending') DESC, s.created_at DESC LIMIT 100
      ) AS item
    ), '[]'::jsonb)
  )
$$;

CREATE OR REPLACE FUNCTION public.phh_submission_add(_kind text, _title text, _body text, _link text, _rp integer, _interact integer)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path to 'public'
AS $$
DECLARE
  submission_id uuid;
  player public.profiles%ROWTYPE;
BEGIN
  IF NOT public.is_active_player() THEN RAISE EXCEPTION 'not_allowed'; END IF;
  IF _kind NOT IN ('violation', 'commerce', 'marriage') THEN RAISE EXCEPTION 'bad_entry'; END IF;
  SELECT * INTO player FROM public.profiles WHERE id = auth.uid() FOR UPDATE;
  IF _kind = 'commerce' AND (
    coalesce(player.data->>'faction', '') IN ('Hậu cung', 'Hậu viện', 'Hoàng thất') OR
    EXISTS (SELECT 1 FROM public.clans WHERE public.phh_in_clan(data, player.username))
  ) THEN RAISE EXCEPTION 'commerce_ineligible'; END IF;
  IF _kind = 'marriage' AND (
    _rp IS NULL OR _interact IS NULL OR _rp < 0 OR _interact < 0 OR _rp > 9999 OR _interact > 9999
  ) THEN RAISE EXCEPTION 'bad_amount'; END IF;
  IF EXISTS (
    SELECT 1 FROM public.phh_player_submissions
    WHERE player_id = player.id AND kind = _kind
      AND (title, body, link) = (btrim(_title), btrim(_body), btrim(_link))
      AND created_at > now() - interval '24 hours'
  ) THEN RAISE EXCEPTION 'duplicate_submission'; END IF;
  IF _kind = 'commerce' AND EXISTS (
    SELECT 1 FROM public.phh_player_submissions
    WHERE player_id = player.id AND kind = _kind AND status = 'pending'
  ) THEN RAISE EXCEPTION 'commerce_pending'; END IF;
  INSERT INTO public.phh_player_submissions (player_id, kind, title, body, link, rp_comments, interact_comments)
  VALUES (player.id, _kind, btrim(_title), btrim(_body), btrim(_link),
          CASE WHEN _kind = 'marriage' THEN _rp END, CASE WHEN _kind = 'marriage' THEN _interact END)
  RETURNING id INTO submission_id;
  RETURN submission_id;
END
$$;
