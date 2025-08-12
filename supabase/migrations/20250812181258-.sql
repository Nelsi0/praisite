-- Create crm_leads table if not exists
create table if not exists public.crm_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  phone text,
  message text not null,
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

-- Drop existing policies with same names to avoid conflicts
drop policy if exists "Allow anonymous inserts" on public.crm_leads;

-- Only allow INSERTS from anon role; no selects/updates/deletes for anonymous users
create policy "Allow anonymous inserts"
  on public.crm_leads
  for insert
  to anon
  with check (true);

-- Indexes for performance
create index if not exists idx_crm_leads_created_at on public.crm_leads (created_at desc);
create index if not exists idx_crm_leads_email on public.crm_leads (email);
