-- Robot Reports — Phase 1 schema
-- Paste this into Supabase Dashboard → SQL Editor → New Query → Run

-- ============================================================
-- TABLE: reports
-- ============================================================

create table if not exists reports (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),

  -- form fields
  encounter_type text not null check (encounter_type in (
    'just_saw', 'blocked_path', 'near_miss', 'collision', 'received_delivery', 'other'
  )),
  latitude double precision,
  longitude double precision,
  location_text text,
  photo_url text,
  involved_mobility_aid text check (involved_mobility_aid in ('yes', 'no', 'unknown')),
  notes text,
  email text,
  email_consent boolean default false,

  -- moderator fields (filled in during review via Supabase table editor)
  reviewed boolean default false,
  approved boolean default false,
  operator text,    -- 'serve', 'coco', 'avride', 'starship', 'other', 'unknown'
  city text         -- 'jc', 'la', 'chicago', 'other'
);

-- Index for the moderator queue
create index if not exists reports_pending_review
  on reports (created_at)
  where reviewed = false;

-- ============================================================
-- ROW LEVEL SECURITY: reports table
-- ============================================================

alter table reports enable row level security;

-- Anyone can submit a report (anonymous insert allowed)
create policy "Anonymous can submit reports"
  on reports for insert
  to anon
  with check (true);

-- No public reads in Phase 1. Add a "select where approved = true" policy
-- when the public map is built in Phase 2.

-- ============================================================
-- STORAGE: report-photos bucket
-- ============================================================
-- After running this SQL, also do this in the Supabase dashboard:
--   1. Storage → New bucket
--   2. Name: report-photos
--   3. Public bucket: ON
--   4. File size limit: 10 MB
--   5. Allowed MIME types: image/jpeg, image/png, image/heic, image/webp
--
-- Then run the policy below to allow anonymous uploads to that bucket.

-- Allow anonymous photo uploads to the report-photos bucket
create policy "Anonymous can upload report photos"
  on storage.objects for insert
  to anon
  with check (bucket_id = 'report-photos');
