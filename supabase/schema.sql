-- =============================================================
--  Akash Miskar Photography – Supabase database setup
--  Run this whole file once in Supabase > SQL Editor > New query
-- =============================================================

-- 1. Admin users (only emails listed here can manage the site)
create table if not exists public.admin_users (
  email text primary key
);

create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.admin_users
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

-- 2. Categories
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  sort_order int not null default 0,
  cover_url text,
  created_at timestamptz not null default now()
);

-- 3. Photos
create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete cascade,
  title text,
  url text not null,
  storage_path text not null,
  width int,
  height int,
  featured boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists photos_category_idx on public.photos(category_id);

-- 4. Contact form enquiries
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  service text,
  event_date text,
  message text,
  created_at timestamptz not null default now()
);

-- 5. Row Level Security
alter table public.admin_users enable row level security;
alter table public.categories  enable row level security;
alter table public.photos      enable row level security;
alter table public.enquiries   enable row level security;

drop policy if exists "public read categories" on public.categories;
drop policy if exists "admin write categories" on public.categories;
drop policy if exists "public read photos" on public.photos;
drop policy if exists "admin write photos" on public.photos;
drop policy if exists "admin read enquiries" on public.enquiries;
drop policy if exists "admin delete enquiries" on public.enquiries;

create policy "public read categories" on public.categories for select using (true);
create policy "admin write categories" on public.categories for all using (public.is_admin()) with check (public.is_admin());

create policy "public read photos" on public.photos for select using (true);
create policy "admin write photos" on public.photos for all using (public.is_admin()) with check (public.is_admin());

-- Enquiries are inserted by the server (service role); only admins can read/delete
create policy "admin read enquiries" on public.enquiries for select using (public.is_admin());
create policy "admin delete enquiries" on public.enquiries for delete using (public.is_admin());

-- 6. Storage bucket for photos (public read, admin write)
insert into storage.buckets (id, name, public)
values ('photos', 'photos', true)
on conflict (id) do nothing;

drop policy if exists "public read photo files" on storage.objects;
drop policy if exists "admin upload photo files" on storage.objects;
drop policy if exists "admin update photo files" on storage.objects;
drop policy if exists "admin delete photo files" on storage.objects;

create policy "public read photo files" on storage.objects for select using (bucket_id = 'photos');
create policy "admin upload photo files" on storage.objects for insert with check (bucket_id = 'photos' and public.is_admin());
create policy "admin update photo files" on storage.objects for update using (bucket_id = 'photos' and public.is_admin());
create policy "admin delete photo files" on storage.objects for delete using (bucket_id = 'photos' and public.is_admin());

-- 7. Starter categories (edit / delete later from the admin panel)
insert into public.categories (name, slug, sort_order) values
  ('Wedding', 'wedding', 1),
  ('Pre-Wedding', 'pre-wedding', 2),
  ('Maternity', 'maternity', 3),
  ('Candid & Newborn', 'candid-newborn', 4),
  ('Cinematography', 'cinematography', 5),
  ('Videography', 'videography', 6)
on conflict (slug) do nothing;

-- 8. IMPORTANT: add YOUR login email as admin
insert into public.admin_users (email) values ('miskarakash@gmail.com')
on conflict do nothing;
