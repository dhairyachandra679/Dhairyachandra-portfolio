-- ============================================================================
-- DHAIRYA CHANDRA PORTFOLIO - SUPABASE POSTGRES SCHEMA & RLS POLICIES
-- ============================================================================
-- Run this migration in your Supabase SQL Editor (or via Supabase CLI).
-- Includes:
--   1. Updated_at trigger helper
--   2. 11 tables with UUID PKs, timestamps, ordering & publication flags
--   3. Admin authorization table + SECURITY DEFINER is_admin() helper
--   4. Strict Row Level Security (RLS) policies on all tables
--   5. Storage buckets & restricted storage RLS policies
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Automatic updated_at trigger function
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- 2. Admin Users Table (Authoritative DB-level Admin Authorization)
CREATE TABLE IF NOT EXISTS public.admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT DEFAULT 'Dhairya Chandra',
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_admin_users_updated_at
  BEFORE UPDATE ON public.admin_users
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Helper function for RLS: checks if current authenticated user is an active admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users au
    WHERE au.user_id = (SELECT auth.uid())
      AND au.is_active = TRUE
      AND au.role = 'admin'
  );
$$;

-- 3. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  designation TEXT NOT NULL,
  short_title TEXT NOT NULL DEFAULT 'Information Technology Student',
  headline TEXT NOT NULL,
  subheadline TEXT NOT NULL,
  about_paragraphs JSONB NOT NULL DEFAULT '[]'::jsonb,
  monogram TEXT NOT NULL DEFAULT 'DC',
  profile_image_url TEXT,
  location TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  availability_status TEXT NOT NULL DEFAULT 'Available for Internships',
  education_summary TEXT NOT NULL,
  cgpa TEXT DEFAULT '7.50',
  graduation_year TEXT DEFAULT '2027',
  academic_year TEXT DEFAULT 'Third Year',
  languages JSONB NOT NULL DEFAULT '["English", "Hindi", "Gujarati"]'::jsonb,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 4. Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  subtitle TEXT,
  category TEXT NOT NULL,
  category_slug TEXT NOT NULL DEFAULT 'concept',
  status TEXT NOT NULL DEFAULT 'Project Concept',
  badge_color TEXT NOT NULL DEFAULT 'cyan',
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  technologies JSONB NOT NULL DEFAULT '[]'::jsonb,
  image_url TEXT,
  github_url TEXT,
  demo_url TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_projects_published_order
  ON public.projects (is_published, display_order);

CREATE TRIGGER trg_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 5. Skills Table
CREATE TABLE IF NOT EXISTS public.skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  tag TEXT DEFAULT 'Core',
  description TEXT,
  icon TEXT DEFAULT 'Cpu',
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_skills_published_order
  ON public.skills (is_published, category, display_order);

CREATE TRIGGER trg_skills_updated_at
  BEFORE UPDATE ON public.skills
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 6. Certificates Table
CREATE TABLE IF NOT EXISTS public.certificates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  organization TEXT NOT NULL,
  issue_date TEXT,
  description TEXT,
  type TEXT NOT NULL DEFAULT 'certification' CHECK (type IN ('certification', 'achievement', 'training')),
  status TEXT NOT NULL DEFAULT 'Published',
  file_path TEXT,
  storage_path TEXT,
  mime_type TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_certificates_published_order
  ON public.certificates (is_published, display_order);

CREATE TRIGGER trg_certificates_updated_at
  BEFORE UPDATE ON public.certificates
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 7. Documents Table (Resume, Certificates, Academic, Project, Other)
CREATE TABLE IF NOT EXISTS public.documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL DEFAULT 'Other' CHECK (category IN ('Resume', 'Certificates', 'Academic Documents', 'Project Documents', 'Other')),
  file_name TEXT NOT NULL,
  file_path TEXT,
  storage_path TEXT,
  mime_type TEXT,
  file_size BIGINT DEFAULT 0,
  version INTEGER NOT NULL DEFAULT 1,
  is_active_resume BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_documents_category_published
  ON public.documents (category, is_published, is_active_resume);

CREATE TRIGGER trg_documents_updated_at
  BEFORE UPDATE ON public.documents
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 8. Education Table
CREATE TABLE IF NOT EXISTS public.education (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  level TEXT NOT NULL,
  degree TEXT NOT NULL,
  institution TEXT NOT NULL,
  branch TEXT,
  academic_year TEXT,
  metric_label TEXT DEFAULT 'CGPA',
  metric_value TEXT,
  graduation_year TEXT,
  description TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_education_published_order
  ON public.education (is_published, display_order);

CREATE TRIGGER trg_education_updated_at
  BEFORE UPDATE ON public.education
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 9. Achievements Table
CREATE TABLE IF NOT EXISTS public.achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  organization TEXT NOT NULL,
  achievement_date TEXT,
  description TEXT,
  document_url TEXT,
  storage_path TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_achievements_published_order
  ON public.achievements (is_published, display_order);

CREATE TRIGGER trg_achievements_updated_at
  BEFORE UPDATE ON public.achievements
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 10. Training Table
CREATE TABLE IF NOT EXISTS public.training (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  organization TEXT NOT NULL,
  duration TEXT,
  description TEXT,
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  topics JSONB NOT NULL DEFAULT '[]'::jsonb,
  certificate_url TEXT,
  storage_path TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_training_published_order
  ON public.training (is_published, display_order);

CREATE TRIGGER trg_training_updated_at
  BEFORE UPDATE ON public.training
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 11. Social Links & Contact Settings Table
CREATE TABLE IF NOT EXISTS public.social_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  linkedin_url TEXT NOT NULL,
  github_url TEXT NOT NULL,
  phone TEXT,
  location TEXT,
  contact_description TEXT,
  resume_url TEXT DEFAULT '/resume.pdf',
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_social_links_updated_at
  BEFORE UPDATE ON public.social_links
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 12. Activity Logs Table (Admin Audit Trail — Never stores secrets)
CREATE TABLE IF NOT EXISTS public.activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_label TEXT,
  details TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_activity_logs_created_at
  ON public.activity_logs (created_at DESC);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.training ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- admin_users: Only authenticated user can check their own row, or active admin
CREATE POLICY "Users can read own admin_users row"
  ON public.admin_users FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

-- activity_logs: Strictly admin only
CREATE POLICY "Admins can read activity_logs"
  ON public.activity_logs FOR SELECT
  TO authenticated
  USING (public.is_admin());

CREATE POLICY "Admins can insert activity_logs"
  ON public.activity_logs FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

-- Helper macro pattern for content tables:
-- Public (anon + authenticated) reads ONLY is_published = TRUE
-- Admins read ALL and can INSERT / UPDATE / DELETE

-- PROFILES
CREATE POLICY "Public read published profiles"
  ON public.profiles FOR SELECT TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admins manage profiles"
  ON public.profiles FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- PROJECTS
CREATE POLICY "Public read published projects"
  ON public.projects FOR SELECT TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admins manage projects"
  ON public.projects FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- SKILLS
CREATE POLICY "Public read published skills"
  ON public.skills FOR SELECT TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admins manage skills"
  ON public.skills FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- CERTIFICATES
CREATE POLICY "Public read published certificates"
  ON public.certificates FOR SELECT TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admins manage certificates"
  ON public.certificates FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- DOCUMENTS (Private documents remain invisible to public unless explicitly is_published = TRUE)
CREATE POLICY "Public read published documents"
  ON public.documents FOR SELECT TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admins manage documents"
  ON public.documents FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- EDUCATION
CREATE POLICY "Public read published education"
  ON public.education FOR SELECT TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admins manage education"
  ON public.education FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ACHIEVEMENTS
CREATE POLICY "Public read published achievements"
  ON public.achievements FOR SELECT TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admins manage achievements"
  ON public.achievements FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- TRAINING
CREATE POLICY "Public read published training"
  ON public.training FOR SELECT TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admins manage training"
  ON public.training FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- SOCIAL LINKS
CREATE POLICY "Public read published social_links"
  ON public.social_links FOR SELECT TO anon, authenticated
  USING (is_published = TRUE OR public.is_admin());

CREATE POLICY "Admins manage social_links"
  ON public.social_links FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ============================================================================
-- STORAGE BUCKETS & STORAGE RLS POLICIES
-- ============================================================================

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('certificates', 'certificates', FALSE, 10485760, ARRAY['application/pdf', 'image/png', 'image/jpeg', 'image/webp']),
  ('documents', 'documents', FALSE, 15728640, ARRAY['application/pdf', 'image/png', 'image/jpeg', 'image/webp']),
  ('project-images', 'project-images', TRUE, 5242880, ARRAY['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']),
  ('profile-images', 'profile-images', TRUE, 5242880, ARRAY['image/png', 'image/jpeg', 'image/webp'])
ON CONFLICT (id) DO NOTHING;

-- Public read for public image buckets
CREATE POLICY "Public read project and profile images"
  ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id IN ('project-images', 'profile-images'));

-- Admin full read/write/delete across all 4 portfolio buckets
CREATE POLICY "Admins manage all storage objects"
  ON storage.objects FOR ALL TO authenticated
  USING (
    bucket_id IN ('certificates', 'documents', 'project-images', 'profile-images')
    AND public.is_admin()
  )
  WITH CHECK (
    bucket_id IN ('certificates', 'documents', 'project-images', 'profile-images')
    AND public.is_admin()
  );

-- Allow public visitors to read signed/published certificate & resume files via signed URLs
-- (Signed URLs bypass RLS when generated by an authorized session or edge function;
--  for public published resume/certificates stored in private buckets, admins can also
--  store public-facing PDFs in public/ or generate signed URLs).
