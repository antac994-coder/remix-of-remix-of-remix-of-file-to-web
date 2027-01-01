/*
# Phủ Hách Hòa — player submissions (migration 16 of 18)

1. New table `phh_player_submissions`: violation and commerce reports from players
   (title, body, link, staff review). RLS enabled, revoked from PUBLIC/anon/authenticated
   — access only through the phh_submission_* functions.

2. New functions
- `phh_submission_staff(_kind)`: which staff permission reviews each kind.
- `phh_submission_list(_kind)`: staff see the queue; players see their own.
- `phh_submission_add`: active players only; commerce closed to the court and clans;
  duplicate within 24h rejected; one pending commerce submission at a time.
- `phh_submission_decide`: staff accept or reject with a review note.

3. Grants
- All four functions revoked from PUBLIC/anon/authenticated; list/add/decide granted to
  `authenticated` (staff checks happen inside).

4. Notes
- Applied verbatim from the project's shipped migration set.
*/

CREATE TABLE public.phh_player_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  kind text NOT NULL CHECK (kind IN ('violation', 'commerce')),
  title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 160),
  body text NOT NULL CHECK (char_length(body) BETWEEN 1 AND 2000),
  link text NOT NULL CHECK (char_length(link) BETWEEN 10 AND 500 AND link ~ '^https://[^[:space:]]+$'),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
  review text NOT NULL DEFAULT '' CHECK (char_length(review) <= 600),
  reviewed_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  reviewed_at timestamptz
);
CREATE INDEX phh_player_submissions_by_player ON public.phh_player_submissions(player_id, created_at DESC);
CREATE INDEX phh_player_submissions_queue ON public.phh_player_submissions(kind, status, created_at DESC);
ALTER TABLE public.phh_player_submissions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.phh_player_submissions FROM PUBLIC, anon, authenticated;

CREATE FUNCTION public.phh_submission_staff(_kind text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path to 'public'
AS $$
  SELECT CASE _kind
    WHEN 'violation' THEN public.has_admin_perm('mod:violations')
    WHEN 'commerce' THEN public.has_admin_perm('kinhthuong:shops')
    ELSE false
  END
$$;

CREATE FUNCTION public.phh_submission_list(_kind text)
RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path to 'public'
AS $$
  SELECT jsonb_build_object(
    'staff', public.phh_submission_staff(_kind),
    'canSubmit', public.is_active_player(),
    'items', coalesce((
      SELECT jsonb_agg(to_jsonb(item) ORDER BY item.created_at DESC)
      FROM (
        SELECT s.id, p.username AS player, s.title, s.body, s.link, s.status, s.review,
               s.created_at, s.reviewed_at
        FROM public.phh_player_submissions s JOIN public.profiles p ON p.id = s.player_id
        WHERE s.kind = _kind
          AND (public.phh_submission_staff(_kind) OR (public.is_active_player() AND s.player_id = auth.uid()))
        ORDER BY (s.status = 'pending') DESC, s.created_at DESC LIMIT 100
      ) AS item
    ), '[]'::jsonb)
  )
$$;

CREATE FUNCTION public.phh_submission_add(_kind text, _title text, _body text, _link text)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path to 'public'
AS $$
DECLARE
  submission_id uuid;
  player public.profiles%ROWTYPE;
BEGIN
  IF NOT public.is_active_player() THEN RAISE EXCEPTION 'not_allowed'; END IF;
  IF _kind NOT IN ('violation', 'commerce') THEN RAISE EXCEPTION 'bad_entry'; END IF;
  SELECT * INTO player FROM public.profiles WHERE id = auth.uid() FOR UPDATE;
  IF _kind = 'commerce' AND (
    coalesce(player.data->>'faction', '') IN ('Hậu cung', 'Hậu viện', 'Hoàng thất') OR
    EXISTS (SELECT 1 FROM public.clans WHERE public.phh_in_clan(data, player.username))
  ) THEN RAISE EXCEPTION 'commerce_ineligible'; END IF;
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
  INSERT INTO public.phh_player_submissions (player_id, kind, title, body, link)
  VALUES (player.id, _kind, btrim(_title), btrim(_body), btrim(_link))
  RETURNING id INTO submission_id;
  RETURN submission_id;
END
$$;

CREATE FUNCTION public.phh_submission_decide(_id uuid, _accept boolean, _review text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path to 'public'
AS $$
DECLARE
  own_kind text;
BEGIN
  SELECT kind INTO own_kind FROM public.phh_player_submissions WHERE id = _id FOR UPDATE;
  IF own_kind IS NULL OR NOT public.phh_submission_staff(own_kind) THEN RAISE EXCEPTION 'not_allowed'; END IF;
  UPDATE public.phh_player_submissions
  SET status = CASE WHEN _accept THEN 'accepted' ELSE 'rejected' END,
      review = btrim(_review), reviewed_by = auth.uid(), reviewed_at = now()
  WHERE id = _id AND status = 'pending';
  IF NOT FOUND THEN RAISE EXCEPTION 'already_reviewed'; END IF;
  RETURN true;
END
$$;

REVOKE ALL ON FUNCTION public.phh_submission_staff(text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.phh_submission_list(text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.phh_submission_add(text,text,text,text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.phh_submission_decide(uuid,boolean,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.phh_submission_list(text), public.phh_submission_add(text,text,text,text), public.phh_submission_decide(uuid,boolean,text) TO authenticated;
