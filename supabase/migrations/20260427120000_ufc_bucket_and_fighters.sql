-- Storage: public bucket for fighter images (id must match script: ufc)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'ufc',
  'ufc',
  true,
  5242880,
  ARRAY['image/svg+xml', 'image/png', 'image/jpeg', 'image/webp', 'image/gif']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Anyone can read objects in the ufc bucket (public CDN-style URLs)
DROP POLICY IF EXISTS "Public read objects in ufc" ON storage.objects;
CREATE POLICY "Public read objects in ufc"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'ufc');

-- Fighters table (snake_case columns; app maps via mapFighterRow)
CREATE TABLE IF NOT EXISTS public.fighters (
  id text PRIMARY KEY,
  name text NOT NULL,
  nickname text,
  rating double precision NOT NULL DEFAULT 0,
  wins integer NOT NULL DEFAULT 0,
  losses integer NOT NULL DEFAULT 0,
  draws integer NOT NULL DEFAULT 0,
  division text NOT NULL,
  promotion text NOT NULL,
  nationality text NOT NULL DEFAULT '',
  image text NOT NULL,
  bio text,
  style text NOT NULL,
  win_percentage double precision NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  sig_strikes_landed_per_15 double precision,
  sig_strike_accuracy double precision,
  takedown_average double precision,
  takedown_defense double precision
);

ALTER TABLE public.fighters ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "fighters_select_public" ON public.fighters;
CREATE POLICY "fighters_select_public"
  ON public.fighters FOR SELECT
  TO anon, authenticated
  USING (true);

GRANT SELECT ON public.fighters TO anon, authenticated;
GRANT ALL ON public.fighters TO service_role;
