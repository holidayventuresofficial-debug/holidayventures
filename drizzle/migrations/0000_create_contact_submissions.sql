CREATE TABLE public.contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  destination TEXT,
  travel_date DATE,
  travellers INTEGER,
  message TEXT NOT NULL,
  package_title TEXT,
  source TEXT NOT NULL DEFAULT 'website',
  consent BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT INSERT ON public.contact_submissions TO anon;
GRANT INSERT ON public.contact_submissions TO authenticated;
GRANT ALL ON public.contact_submissions TO service_role;

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Visitors can submit contact enquiries"
ON public.contact_submissions
FOR INSERT
TO anon, authenticated
WITH CHECK (
  consent = true
  AND char_length(trim(full_name)) BETWEEN 2 AND 100
  AND char_length(trim(email)) BETWEEN 5 AND 255
  AND position('@' in email) > 1
  AND char_length(trim(message)) BETWEEN 10 AND 2000
  AND (phone IS NULL OR char_length(phone) <= 30)
  AND (destination IS NULL OR char_length(destination) <= 100)
  AND (travellers IS NULL OR travellers BETWEEN 1 AND 30)
  AND (package_title IS NULL OR char_length(package_title) <= 160)
  AND char_length(source) <= 40
);

CREATE INDEX contact_submissions_created_at_idx ON public.contact_submissions (created_at DESC);