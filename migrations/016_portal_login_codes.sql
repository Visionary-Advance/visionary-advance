-- Client portal sign-in codes: 6 digits, emailed. One row per code sent.
-- Main Supabase instance. Same rules as migrations/014_client_portal.sql:
-- service role only, and only a hash of the code is stored.
create table if not exists client_portal_codes (
  id uuid primary key default gen_random_uuid(),
  email text not null check (email = lower(email)),
  code_hash text not null,
  attempts int not null default 0,
  expires_at timestamptz not null,
  used_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists idx_client_portal_codes_email on client_portal_codes(email, created_at desc);

alter table client_portal_codes enable row level security;
revoke all on client_portal_codes from anon, authenticated;
