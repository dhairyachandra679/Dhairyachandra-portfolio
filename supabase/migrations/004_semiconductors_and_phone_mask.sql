-- 004_semiconductors_and_phone_mask.sql
-- 1. Masks phone number to XXXXXXX627 in profiles & social_links
-- 2. Adds "Introduction to Semiconductors" immediately before "Udemy – Product AI Design"

UPDATE public.profiles
SET phone = 'XXXXXXX627'
WHERE phone IS NOT NULL;

UPDATE public.social_links
SET phone = 'XXXXXXX627'
WHERE phone IS NOT NULL;

UPDATE public.certificates
SET display_order = 1
WHERE title ILIKE '%ServiceHub%';

UPDATE public.certificates
SET display_order = 2
WHERE title ILIKE '%Azure%' OR organization ILIKE '%Microsoft%';

INSERT INTO public.certificates (
  title, organization, issue_date, description, type, status, file_path, display_order, is_published
)
SELECT
  'Introduction to Semiconductors',
  'Intel, India Semiconductor Mission, Ministry of Electronics and Information Technology',
  'December 16, 2026',
  '',
  'certification',
  'Published',
  '/certificates/introduction-to-semiconductors.pdf',
  3,
  TRUE
WHERE NOT EXISTS (
  SELECT 1 FROM public.certificates WHERE title ILIKE '%Introduction to Semiconductors%'
);

UPDATE public.certificates
SET display_order = 4
WHERE title ILIKE '%Udemy%' OR organization ILIKE '%Udemy%';
