-- 002_featured_projects.sql
-- Adds is_featured & screenshots columns, removes legacy entries,
-- and sets the exact 5 ordered projects:
--   1. ServiceHub (Featured)
--   2. AGRIscan AI
--   3. VYBE
--   4. MarketMind AI (In Development)
--   5. TuneMotion (In Development)

ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS screenshots JSONB NOT NULL DEFAULT '[]'::jsonb;

CREATE INDEX IF NOT EXISTS idx_projects_featured_order
  ON public.projects (is_published, is_featured DESC, display_order ASC);

DELETE FROM public.projects WHERE slug IN ('kaushal-trace', 'muscleup');

UPDATE public.projects SET display_order = 1, is_featured = TRUE WHERE slug = 'servicehub';
UPDATE public.projects SET display_order = 2, is_featured = FALSE WHERE slug = 'agriscan-ai';
UPDATE public.projects SET display_order = 3, is_featured = FALSE WHERE slug = 'vybe';

INSERT INTO public.projects (
  slug, name, subtitle, category, category_slug, status, badge_color,
  short_description, full_description, features, technologies, display_order, is_featured, is_published
) VALUES
(
  'marketmind-ai',
  'MarketMind AI',
  'AI-Powered Digital Marketing Platform',
  'AI / Digital Marketing',
  'ai',
  'In Development',
  'cyan',
  'An AI-powered digital marketing platform designed to assist with SEO analysis, keyword research, content optimization, and marketing workflows.',
  'MarketMind AI is an AI-powered digital marketing platform currently in development, built to assist with SEO analysis, keyword research, content optimization, and streamlined marketing workflows.',
  '["SEO analysis workflow", "Keyword research assistance", "Content optimization support", "Marketing workflow concepts"]'::jsonb,
  '["Artificial Intelligence", "SEO Analysis", "Keyword Research", "Content Optimization"]'::jsonb,
  4,
  FALSE,
  TRUE
),
(
  'tunemotion',
  'TuneMotion',
  'Music-Video Generation Application',
  'Audio / Visual AI Concept',
  'concept',
  'In Development',
  'pink',
  'A music-video generation application concept that transforms uploaded audio into rhythm-based visual videos with customizable styles and effects.',
  'TuneMotion is a music-video generation application concept currently in development, designed to transform uploaded audio into rhythm-based visual videos with customizable styles and effects.',
  '["Audio upload to visual transformation", "Rhythm-based visual synchronization", "Customizable styles and visual effects"]'::jsonb,
  '["Audio-to-Video Concept", "Rhythm Sync", "Visual Styles", "Customizable Effects"]'::jsonb,
  5,
  FALSE,
  TRUE
)
ON CONFLICT (slug) DO UPDATE SET
  display_order = EXCLUDED.display_order,
  status = EXCLUDED.status,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  features = EXCLUDED.features,
  technologies = EXCLUDED.technologies,
  is_featured = EXCLUDED.is_featured,
  is_published = TRUE;
