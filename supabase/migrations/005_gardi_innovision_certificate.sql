-- 005_gardi_innovision_certificate.sql
-- Updates the existing Gardi certificate entry (without creating a duplicate)
-- to attach the Gardi Innovision 2026 – Runner-Up certificate details & image.

UPDATE public.certificates
SET
  title = 'Gardi Innovision 2026 – Runner-Up',
  organization = 'B.H. Gardi College of Engineering & Technology',
  issue_date = '17 October 2026',
  description = 'Runner-Up at Gardi Innovision 2026 – National-Level Project Fair for Diploma Engineers.',
  type = 'achievement',
  status = 'Published',
  file_path = '/certificates/gardi-innovision-2026-runner-up.jpg',
  mime_type = 'image/jpeg',
  display_order = 1,
  is_published = TRUE
WHERE title ILIKE '%ServiceHub%' OR title ILIKE '%Gardi%' OR organization ILIKE '%Gardi%';

UPDATE public.certificates SET display_order = 2 WHERE title ILIKE '%Azure%' OR organization ILIKE '%Microsoft%';
UPDATE public.certificates SET display_order = 3 WHERE title ILIKE '%Semiconductor%';
UPDATE public.certificates SET display_order = 4 WHERE title ILIKE '%Udemy%' OR organization ILIKE '%Udemy%';
