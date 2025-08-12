-- Idempotent setup for crm_leads with clean policies
create extension if not exists pgcrypto;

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

-- Ensure RLS is enabled
alter table public.crm_leads enable row level security;

-- Drop existing policies to avoid duplicates, then recreate the correct set
drop policy if exists "Allow anonymous inserts for leads" on public.crm_leads;
drop policy if exists "Anyone can submit leads" on public.crm_leads;
drop policy if exists "Service role can view leads" on public.crm_leads;

-- Allow inserts from anonymous and authenticated users
create policy "Anyone can submit leads"
  on public.crm_leads
  for insert
  to anon, authenticated
  with check (true);

-- Only service role can SELECT (keep data private)
create policy "Service role can view leads"
  on public.crm_leads
  for select
  to public
  using (auth.role() = 'service_role');

-- Helpful indexes
create index if not exists idx_crm_leads_created_at on public.crm_leads (created_at desc);
create index if not exists idx_crm_leads_email on public.crm_leads (email);
