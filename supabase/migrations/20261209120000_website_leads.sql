-- ESTINAD Landing — website lead capture persistence (demo, quote, contact, partners)
-- RLS enabled; browser roles have no direct access.
-- Writes go through Next.js route handlers using the server-side service-role key.

create extension if not exists pgcrypto;

create table if not exists public.website_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  reference text not null unique,
  kind text not null check (kind in ('demo', 'quote', 'contact', 'partners')),
  full_name text not null,
  company_name text not null default '',
  email text not null,
  phone text not null default '',
  locale text,
  source text not null default 'website',
  consent boolean not null default false,
  payload jsonb not null default '{}'::jsonb
);

create index if not exists website_leads_created_at_idx
  on public.website_leads (created_at desc);
create index if not exists website_leads_kind_created_at_idx
  on public.website_leads (kind, created_at desc);
create index if not exists website_leads_reference_idx
  on public.website_leads (reference);

alter table public.website_leads enable row level security;

-- No policies for anon/authenticated: only service-role (bypasses RLS) writes via API.
revoke all on table public.website_leads from anon, authenticated;
