-- Optional Supabase Schema if deploying frontend statically with Supabase instead of the built-in Node+SQLite server.
-- 1. Create the wishes table
CREATE TABLE IF NOT EXISTS public.wishes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name text NOT NULL CHECK (char_length(sender_name) BETWEEN 1 AND 60),
  message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 1000),
  image_url text,
  envelope_style integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 2. Enable public read & insert (for team Christmas wish tree)
ALTER TABLE public.wishes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read Christmas wishes"
  ON public.wishes FOR SELECT
  USING (true);

CREATE POLICY "Anyone can hang a Christmas wish"
  ON public.wishes FOR INSERT
  WITH CHECK (true);

-- 3. Create a public storage bucket named "wish-images" in Supabase Dashboard -> Storage
-- and allow public SELECT + INSERT on bucket_id = 'wish-images'.
