-- Restore full phone number (7984827627) and add Scaler × Flow Certificate of Participation
-- Keep Udemy – Product AI Design as the final certificate.

UPDATE public.profiles
SET phone = '7984827627'
WHERE phone = 'XXXXXXX627' OR email = 'dhairyachandra9@gmail.com';

UPDATE public.social_links
SET phone = '7984827627'
WHERE phone = 'XXXXXXX627' OR email = 'dhairyachandra9@gmail.com';

UPDATE public.certificates
SET display_order = 5
WHERE title ILIKE '%Udemy%' OR organization ILIKE '%Udemy%';

INSERT INTO public.certificates (
  title,
  organization,
  issue_date,
  description,
  type,
  status,
  file_path,
  mime_type,
  display_order,
  is_published
)
SELECT
  'Certificate of Participation – India Runs on Voice Grand Finale',
  'Scaler × Flow',
  '13 December 2026',
  '',
  'certification',
  'Published',
  '/certificates/scaler-flow-participation.pdf',
  'application/pdf',
  4,
  TRUE
WHERE NOT EXISTS (
  SELECT 1 FROM public.certificates
  WHERE organization ILIKE '%Scaler%' OR title ILIKE '%Voice Grand Finale%'
);
