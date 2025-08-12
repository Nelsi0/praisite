-- Create table for Academy enrollments
create table if not exists public.academy_enrollments (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  course text not null,
  name text not null,
  email text not null,
  phone text,
  experience_level text,
  background text,
  goals text,
  availability text,
  quiz text,
  lang text not null default 'en',
  consent boolean not null default false,
  source_path text
);

-- Enable RLS
alter table public.academy_enrollments enable row level security;

-- Policies: allow anonymous inserts (public form), restrict reads
drop policy if exists "Anyone can submit academy enrollments" on public.academy_enrollments;
create policy "Anyone can submit academy enrollments"
  on public.academy_enrollments for insert
  with check (true);

drop policy if exists "Service role can view academy enrollments" on public.academy_enrollments;
create policy "Service role can view academy enrollments"
  on public.academy_enrollments for select
  using (auth.role() = 'service_role');

-- Update updated_at on change
drop trigger if exists update_academy_enrollments_updated_at on public.academy_enrollments;
create trigger update_academy_enrollments_updated_at
before update on public.academy_enrollments
for each row execute function public.update_updated_at_column();