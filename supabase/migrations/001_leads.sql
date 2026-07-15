create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null unique,
  created_at timestamptz not null default now(),
  lead_type text not null check (lead_type in ('participant', 'referrer')),
  full_name text not null,
  email text not null,
  phone text not null,
  suburb text not null,
  support_type text not null,
  preferred_contact text not null check (preferred_contact in ('phone', 'email', 'text')),
  message text,
  consent_at timestamptz not null,
  form_id text not null,
  landing_page text not null,
  attribution jsonb not null default '{}'::jsonb,
  crm_status text not null default 'not_configured' check (crm_status in ('not_configured', 'pending', 'sent')),
  crm_synced_at timestamptz
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_crm_status_idx on public.leads (crm_status) where crm_status = 'pending';

alter table public.leads enable row level security;

revoke all on table public.leads from anon, authenticated;

comment on table public.leads is 'Minimal first-contact enquiries. Access is server-side only through the service role.';
comment on column public.leads.attribution is 'UTM and Meta click attribution captured with the enquiry.';
