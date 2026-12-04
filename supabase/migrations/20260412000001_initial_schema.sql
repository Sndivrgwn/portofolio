-- Portfolio Website + Dashboard CMS Schema
-- Pemilik: Sandi Virgiawan, Fullstack Developer

-- 1. Profile
create table if not exists public.profile (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  logo_text text,
  hero_left_text text,
  hero_right_text text,
  hero_greeting text,
  hero_intro text,
  hero_photo_url text,
  photo_url text,
  bio text,
  location text,
  email text,
  cv_url text,
  skills text[] default '{}',
  tools text[] default '{}',
  experience jsonb default '[]',
  education jsonb default '[]',
  socials jsonb default '[]',
  contact_heading text,
  updated_at timestamptz default now()
);

-- 2. Stats
create table if not exists public.stats (
  id uuid primary key default gen_random_uuid(),
  value numeric not null,
  suffix text default '',
  label text not null,
  sort_order int default 0
);

-- 3. Services
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  image_url text,
  link text,
  sort_order int default 0
);

-- 4. Testimonials
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  job_title text,
  company text,
  avatar_url text,
  quote text not null,
  visible boolean default true,
  sort_order int default 0
);

-- 5. Workstation / Process
create table if not exists public.workstation (
  id uuid primary key default gen_random_uuid(),
  title text,
  body text,
  image_url text,
  steps jsonb default '[]'
);

-- 6. Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text,
  year int,
  summary text,
  role text,
  client text,
  duration text,
  tools text[] default '{}',
  problem text,
  solution text,
  result text,
  cover_url text,
  gallery_urls text[] default '{}',
  external_links jsonb default '[]',
  blocks jsonb default '[]',
  featured boolean default false,
  status text default 'draft' check (status in ('draft', 'published')),
  sort_order int default 0,
  seo_title text,
  seo_description text,
  og_image_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 7. Messages (Contact Form)
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

-- 8. Site Settings
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  site_title text,
  site_description text,
  favicon_url text,
  og_image_url text,
  primary_color text default '#4468D8',
  accent_color text default '#FFE81F',
  animations_enabled boolean default true
);

-- Indexes
create index if not exists idx_projects_slug on public.projects (slug);
create index if not exists idx_projects_status_sort on public.projects (status, sort_order);
create index if not exists idx_stats_sort on public.stats (sort_order);
create index if not exists idx_services_sort on public.services (sort_order);
create index if not exists idx_testimonials_sort on public.testimonials (visible, sort_order);

-- Enable Row Level Security
alter table public.profile enable row level security;
alter table public.stats enable row level security;
alter table public.services enable row level security;
alter table public.testimonials enable row level security;
alter table public.workstation enable row level security;
alter table public.projects enable row level security;
alter table public.messages enable row level security;
alter table public.site_settings enable row level security;

-- Public Read Policies
create policy "Public can view profile" on public.profile
  for select using (true);

create policy "Public can view stats" on public.stats
  for select using (true);

create policy "Public can view services" on public.services
  for select using (true);

create policy "Public can view visible testimonials" on public.testimonials
  for select using (visible = true);

create policy "Public can view workstation" on public.workstation
  for select using (true);

create policy "Public can view published projects" on public.projects
  for select using (status = 'published');

create policy "Public can view site settings" on public.site_settings
  for select using (true);

-- Public Insert for Contact Messages
create policy "Public can insert contact messages" on public.messages
  for insert with check (true);

-- Authenticated Admin Full Access Policies (single admin via Supabase Auth)
create policy "Admin full access profile" on public.profile
  for all to authenticated using (true) with check (true);

create policy "Admin full access stats" on public.stats
  for all to authenticated using (true) with check (true);

create policy "Admin full access services" on public.services
  for all to authenticated using (true) with check (true);

create policy "Admin full access testimonials" on public.testimonials
  for all to authenticated using (true) with check (true);

create policy "Admin full access workstation" on public.workstation
  for all to authenticated using (true) with check (true);

create policy "Admin full access projects" on public.projects
  for all to authenticated using (true) with check (true);

create policy "Admin full access messages" on public.messages
  for all to authenticated using (true) with check (true);

create policy "Admin full access site_settings" on public.site_settings
  for all to authenticated using (true) with check (true);

-- Storage Bucket: media (public read, admin write)
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "Public read media bucket"
  on storage.objects for select
  using (bucket_id = 'media');

create policy "Admin upload media bucket"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'media');

create policy "Admin update media bucket"
  on storage.objects for update to authenticated
  using (bucket_id = 'media');

create policy "Admin delete media bucket"
  on storage.objects for delete to authenticated
  using (bucket_id = 'media');
