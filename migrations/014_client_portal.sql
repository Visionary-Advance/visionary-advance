-- Client portal: clients sign in with an emailed link and send files to us.
-- Main Supabase instance. Storage: private bucket `client-files`.
--
-- Portal people are NOT Supabase Auth users. WaaS shares this database, so an
-- auth.users row would also create a WaaS customer (on_auth_user_created).
-- Every table is reachable with the service role only: RLS on, no policies,
-- and no grants to anon / authenticated.
-- (portal_users, portal_assets and portal_business_info are older, unrelated tables.)

create table if not exists client_portal_members (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references crm_businesses(id) on delete cascade,
  lead_id uuid references crm_leads(id) on delete set null,
  email text not null check (email = lower(email)),
  name text,
  invited_by text,
  invited_at timestamptz not null default now(),
  last_login_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  unique (business_id, email)
);
create index if not exists idx_client_portal_members_email on client_portal_members(email);

-- One-time sign-in links. Only the SHA-256 of the token is stored.
create table if not exists client_portal_links (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references client_portal_members(id) on delete cascade,
  token_hash text not null unique,
  expires_at timestamptz not null,
  used_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists idx_client_portal_links_member on client_portal_links(member_id, created_at desc);

create table if not exists client_portal_sessions (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references client_portal_members(id) on delete cascade,
  token_hash text not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index if not exists idx_client_portal_sessions_member on client_portal_sessions(member_id);

-- business_id is RESTRICT on purpose: deleting a business must not silently
-- drop the only record of files that still sit in storage.
create table if not exists client_portal_files (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references crm_businesses(id) on delete restrict,
  member_id uuid references client_portal_members(id) on delete set null,
  source text not null check (source in ('client', 'team')),
  uploader_name text,
  folder text not null check (folder in ('logos', 'photos', 'documents', 'other')),
  file_name text not null,
  storage_path text not null unique,
  thumb_path text,
  mime_type text,
  size_bytes bigint not null default 0,
  note text,
  status text not null default 'pending' check (status in ('pending', 'ready')),
  notified_at timestamptz,
  seen_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists idx_client_portal_files_business on client_portal_files(business_id, created_at desc);
create index if not exists idx_client_portal_files_member on client_portal_files(member_id);
create index if not exists idx_client_portal_files_open on client_portal_files(created_at)
  where status = 'pending' or notified_at is null;

create table if not exists client_portal_notes (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references crm_businesses(id) on delete cascade,
  member_id uuid references client_portal_members(id) on delete set null,
  author_name text,
  body text not null check (char_length(body) between 1 and 5000),
  notified_at timestamptz,
  seen_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists idx_client_portal_notes_business on client_portal_notes(business_id, created_at desc);
create index if not exists idx_client_portal_notes_member on client_portal_notes(member_id);

alter table client_portal_members enable row level security;
alter table client_portal_links enable row level security;
alter table client_portal_sessions enable row level security;
alter table client_portal_files enable row level security;
alter table client_portal_notes enable row level security;

revoke all on client_portal_members, client_portal_links, client_portal_sessions,
  client_portal_files, client_portal_notes from anon, authenticated;

-- Private bucket, 50 MB per file (the most this Supabase project accepts today).
-- To raise it: Supabase → Storage → Settings, then this bucket, then
-- MAX_FILE_BYTES in lib/portal-shared.js.
insert into storage.buckets (id, name, public, file_size_limit)
values ('client-files', 'client-files', false, 52428800)
on conflict (id) do nothing;
