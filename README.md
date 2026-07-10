# 💕 qenisa — Povestea noastră

Un website cadou cu timeline, hartă de călătorii și album foto — powered by **Supabase**.

## Funcționalități

- **Animație header** — denisa devine qenisa
- **Timeline** — evenimente și aniversări
- **Hartă interactivă** — locuri vizitate
- **Album foto** — upload persistent în cloud (1 GB gratuit)
- **Pentru amândoi** — Marius și Deni pot adăuga conținut

## Pornire rapidă

```bash
npm install
cp .env.example .env   # completează cheile Supabase
npm run dev
```

Deschide **http://localhost:5173**

Ghid complet setup: **`DEPLOY-SUPABASE.md`**

## Setup Supabase (prima dată)

1. Creează proiect pe [supabase.com](https://supabase.com) (fără card)
2. Rulează `supabase/schema.sql` în SQL Editor
3. Copiază URL + anon key în `.env`

## Pagini

- **/** — Timeline
- **/harta** — Harta
- **/album** — Album foto

## Deploy (gratuit, fără card)

- **Supabase** — date + poze (1 GB)
- **Netlify / Cloudflare Pages / Vercel** — site static + domeniu gratuit

Vezi `DEPLOY-SUPABASE.md` pentru pașii completi.

## Tehnologii

- React + Vite + React Router
- Supabase (PostgreSQL + Storage)
- Leaflet + OpenStreetMap
