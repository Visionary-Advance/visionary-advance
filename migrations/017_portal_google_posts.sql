-- Google Business post ideas sent through the client portal. Photos are normal
-- client_portal_files rows with post_id set. Service role only, like 014.
create table if not exists client_portal_posts (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references crm_businesses(id) on delete cascade,
  member_id uuid references client_portal_members(id) on delete set null,
  author_name text,
  kind text not null check (kind in ('project', 'update', 'offer')),
  title text not null check (char_length(title) between 1 and 100),
  location text check (char_length(location) <= 100),
  details text not null check (char_length(details) between 1 and 1000),
  quote text check (char_length(quote) <= 250),
  starts_on date, -- project: the day it was finished; offer: first day
  ends_on date,   -- offer: last day
  posted_at timestamptz,
  posted_url text,
  notified_at timestamptz,
  seen_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists idx_client_portal_posts_business on client_portal_posts(business_id, created_at desc);
create index if not exists idx_client_portal_posts_member on client_portal_posts(member_id);

alter table client_portal_posts enable row level security;
revoke all on client_portal_posts from anon, authenticated;

-- RESTRICT: deleting a post must go through deletePost(), which removes the
-- photos from storage first.
alter table client_portal_files
  add column if not exists post_id uuid references client_portal_posts(id) on delete restrict;
create index if not exists idx_client_portal_files_post on client_portal_files(post_id) where post_id is not null;
