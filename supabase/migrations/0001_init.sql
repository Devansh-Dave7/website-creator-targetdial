-- Phase 1 schema. Single-user tool; auth/RLS deferred.

create extension if not exists "pgcrypto";

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  template_id text not null default 'positively-clean',
  config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists projects_updated_at_idx on projects (updated_at desc);

create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists projects_set_updated_at on projects;
create trigger projects_set_updated_at
  before update on projects
  for each row execute function set_updated_at();

-- Storage bucket for uploaded template assets (logos, hero, service images).
-- Run once in the SQL editor:
-- insert into storage.buckets (id, name, public) values ('project-assets', 'project-assets', true)
-- on conflict (id) do nothing;
