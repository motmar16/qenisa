-- Rulează în Supabase SQL Editor dacă ai deja proiectul creat
-- Adaugă suport poze la evenimente

alter table events add column if not exists photo_path text;
