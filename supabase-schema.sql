-- SainikPath Database Schema
-- Run this in the Supabase SQL Editor to set up your database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── PROFILES ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.profiles (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  full_name   TEXT,
  role        TEXT CHECK (role IN ('aspirant', 'mentor', 'admin')) DEFAULT 'aspirant',
  avatar_url  TEXT,
  ssb_board   TEXT,
  service     TEXT,
  entry_type  TEXT,
  bio         TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone"
  ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, full_name, role)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    COALESCE(NEW.raw_user_meta_data->>'role', 'aspirant')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ─── MENTORS ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.mentors (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id       UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  board_cleared    TEXT NOT NULL,
  service          TEXT NOT NULL,
  entry_type       TEXT NOT NULL,
  year_cleared     INT,
  attempts         INT DEFAULT 1,
  experience_text  TEXT,
  help_tags        TEXT[] DEFAULT '{}',
  is_verified      BOOLEAN DEFAULT FALSE,
  sessions_count   INT DEFAULT 0,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.mentors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Verified mentors are public"
  ON public.mentors FOR SELECT USING (is_verified = true OR auth.uid() IS NOT NULL);

CREATE POLICY "Mentors can update own record"
  ON public.mentors FOR UPDATE
  USING (profile_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

CREATE POLICY "Mentors can insert own record"
  ON public.mentors FOR INSERT
  WITH CHECK (profile_id IN (SELECT id FROM public.profiles WHERE user_id = auth.uid()));

-- ─── ARTICLES ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.articles (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title         TEXT NOT NULL,
  slug          TEXT NOT NULL UNIQUE,
  excerpt       TEXT,
  content       TEXT,
  category      TEXT,
  author_id     UUID REFERENCES public.profiles(id),
  thumbnail_url TEXT,
  read_time     TEXT,
  published_at  TIMESTAMPTZ,
  is_published  BOOLEAN DEFAULT FALSE,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Published articles are public"
  ON public.articles FOR SELECT USING (is_published = true);

-- ─── SESSIONS ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.sessions (
  id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title               TEXT NOT NULL,
  topic               TEXT,
  speaker_name        TEXT,
  speaker_credentials TEXT,
  scheduled_at        TIMESTAMPTZ,
  registration_link   TEXT,
  is_upcoming         BOOLEAN DEFAULT TRUE,
  recording_url       TEXT,
  created_at          TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Sessions are publicly viewable"
  ON public.sessions FOR SELECT USING (true);

-- ─── WAITLIST ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.waitlist (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email      TEXT NOT NULL,
  source     TEXT DEFAULT 'general',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.waitlist ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can join waitlist"
  ON public.waitlist FOR INSERT WITH CHECK (true);

CREATE POLICY "Only admins can view waitlist"
  ON public.waitlist FOR SELECT
  USING (auth.uid() IN (
    SELECT user_id FROM public.profiles WHERE role = 'admin'
  ));
