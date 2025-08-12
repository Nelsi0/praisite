-- Create crm_leads table for contact form submissions
create table if not exists public.crm_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  phone text,
  message text,
  source text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  created_at timestamptz not null default now()
);

-- Enable RLS
alter table public.crm_leads enable row level security;

-- Policies: allow anyone to insert (public-facing contact form); no select/update/delete by default
create policy if not exists "Allow inserts from anonymous users"
  on public.crm_leads
  for insert
  to anon, authenticated
  with check (true);

-- Optional indexes for admin queries
create index if not exists idx_crm_leads_email on public.crm_leads (email);
create index if not exists idx_crm_leads_created_at on public.crm_leads (created_at desc);
