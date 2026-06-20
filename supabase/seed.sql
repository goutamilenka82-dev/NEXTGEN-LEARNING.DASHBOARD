-- Run this in the Supabase SQL editor (Project > SQL Editor > New query)

create table if not exists courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamptz not null default now()
);

-- Row Level Security: lock the table down, then allow public read.
-- Swap the read policy for an auth.uid()-scoped one once you add real accounts.
alter table courses enable row level security;

create policy "Public read access"
  on courses for select
  using (true);

insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 72, 'Atom'),
  ('TypeScript for Large Codebases', 45, 'FileCode2'),
  ('Database Design Fundamentals', 90, 'Database'),
  ('UI Motion & Micro-interactions', 30, 'Sparkles');
