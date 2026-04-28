-- Requires public.fighters from prior migration.
CREATE TABLE IF NOT EXISTS public.events (
  id text PRIMARY KEY,
  name text NOT NULL,
  date timestamptz NOT NULL,
  location text NOT NULL,
  description text,
  image text NOT NULL,
  status text NOT NULL,
  match_ids text[] NOT NULL DEFAULT '{}',
  CONSTRAINT events_status_check CHECK (status IN ('upcoming', 'live', 'completed'))
);

CREATE TABLE IF NOT EXISTS public.matches (
  id text PRIMARY KEY,
  fighter1_id text NOT NULL REFERENCES public.fighters (id) ON DELETE CASCADE,
  fighter2_id text NOT NULL REFERENCES public.fighters (id) ON DELETE CASCADE,
  winner_id text REFERENCES public.fighters (id) ON DELETE SET NULL,
  date timestamptz NOT NULL,
  venue text NOT NULL,
  status text NOT NULL,
  round int,
  duration text,
  CONSTRAINT matches_status_check CHECK (status IN ('scheduled', 'completed', 'cancelled'))
);

CREATE INDEX IF NOT EXISTS idx_events_date ON public.events (date);
CREATE INDEX IF NOT EXISTS idx_matches_date ON public.matches (date);

ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "events_select_public" ON public.events;
CREATE POLICY "events_select_public"
  ON public.events FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "matches_select_public" ON public.matches;
CREATE POLICY "matches_select_public"
  ON public.matches FOR SELECT
  TO anon, authenticated
  USING (true);

GRANT SELECT ON public.events TO anon, authenticated;
GRANT SELECT ON public.matches TO anon, authenticated;
GRANT ALL ON public.events TO service_role;
GRANT ALL ON public.matches TO service_role;
