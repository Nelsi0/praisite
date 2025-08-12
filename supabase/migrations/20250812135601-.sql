-- Create crm_leads table for website contact form submissions
CREATE TABLE IF NOT EXISTS public.crm_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text,
  phone text,
  message text,
  source text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.crm_leads ENABLE ROW LEVEL SECURITY;

-- Recreate policies to avoid duplicates
DROP POLICY IF EXISTS "Anyone can submit leads" ON public.crm_leads;
CREATE POLICY "Anyone can submit leads"
ON public.crm_leads
FOR INSERT
WITH CHECK (true);

DROP POLICY IF EXISTS "Service role can view leads" ON public.crm_leads;
CREATE POLICY "Service role can view leads"
ON public.crm_leads
FOR SELECT
USING (auth.role() = 'service_role');

-- Optional helpful index for admin queries
CREATE INDEX IF NOT EXISTS idx_crm_leads_created_at ON public.crm_leads (created_at DESC);
