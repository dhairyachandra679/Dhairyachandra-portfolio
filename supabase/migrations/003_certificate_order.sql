-- 003_certificate_order.sql
-- Places Udemy – Product AI Design at the very end while keeping
-- ServiceHub Recognition (1) and Microsoft Azure / CloudThat Training (2) first.

UPDATE public.certificates
SET display_order = 1
WHERE title ILIKE '%ServiceHub%';

UPDATE public.certificates
SET display_order = 2
WHERE title ILIKE '%Azure%' OR organization ILIKE '%Microsoft%';

UPDATE public.certificates
SET display_order = 3
WHERE title ILIKE '%Udemy%' OR organization ILIKE '%Udemy%';
