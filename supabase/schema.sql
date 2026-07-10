-- qenisa — schema Supabase
-- Rulează în Supabase Dashboard → SQL Editor → New query → Run

-- Evenimente timeline
create table if not exists events (
  id bigint primary key generated always as identity,
  title text not null,
  description text default '',
  event_date date not null,
  type text not null default 'event',
  author text not null,
  emoji text default '💕',
  photo_path text,
  created_at timestamptz default now()
);

-- Locuri pe hartă
create table if not exists places (
  id bigint primary key generated always as identity,
  name text not null,
  description text default '',
  lat double precision not null,
  lng double precision not null,
  visit_date date,
  author text not null,
  emoji text default '📍',
  created_at timestamptz default now()
);

-- Metadata fotografii (fișierele sunt în Storage)
create table if not exists photos (
  id bigint primary key generated always as identity,
  storage_path text not null,
  caption text default '',
  photo_date date,
  author text not null,
  created_at timestamptz default now()
);

-- RLS: site personal — acces deschis (fără autentificare reală)
alter table events enable row level security;
alter table places enable row level security;
alter table photos enable row level security;

create policy "events_select" on events for select using (true);
create policy "events_insert" on events for insert with check (true);
create policy "events_update" on events for update using (true);
create policy "events_delete" on events for delete using (true);

create policy "places_select" on places for select using (true);
create policy "places_insert" on places for insert with check (true);
create policy "places_update" on places for update using (true);
create policy "places_delete" on places for delete using (true);

create policy "photos_select" on photos for select using (true);
create policy "photos_insert" on photos for insert with check (true);
create policy "photos_update" on photos for update using (true);
create policy "photos_delete" on photos for delete using (true);

-- Storage bucket pentru poze
insert into storage.buckets (id, name, public)
values ('photos', 'photos', true)
on conflict (id) do nothing;

create policy "photos_storage_select"
on storage.objects for select
using (bucket_id = 'photos');

create policy "photos_storage_insert"
on storage.objects for insert
with check (bucket_id = 'photos');

create policy "photos_storage_delete"
on storage.objects for delete
using (bucket_id = 'photos');

-- Date demo (rulează o singură dată)
insert into events (title, description, event_date, type, author, emoji) values
  ('Prima noastră întâlnire', 'Ziua în care totul a început... și știam că e ceva special.', '2024-01-15', 'event', 'marius', '✨'),
  ('Prima dată când am râs împreună', 'Am râs atât de mult încât timpul a dispărut.', '2024-02-20', 'event', 'deni', '😂'),
  ('Prima călătorie împreună', 'Aventura noastră abia începea.', '2024-05-10', 'event', 'marius', '🌍'),
  ('6 luni împreună', 'Jumătate de an de amintiri frumoase!', '2024-07-15', 'anniversary', 'marius', '🎉'),
  ('Prima dată când am gătit împreună', 'Chiar dacă a ieșit haos, a fost perfect.', '2024-08-22', 'event', 'deni', '🍳'),
  ('1 an împreună', 'Un an de iubire, râsete și momente de neuitat.', '2025-01-15', 'anniversary', 'marius', '💝');

insert into places (name, description, lat, lng, visit_date, author, emoji) values
  ('București', 'Acolo unde totul a început', 44.4268, 26.1025, '2024-01-15', 'marius', '🏙️'),
  ('Brașov', 'Prima noastră escapadă la munte', 45.6427, 25.5887, '2024-05-10', 'deni', '🏔️');
