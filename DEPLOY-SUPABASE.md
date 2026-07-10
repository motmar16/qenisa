# Deploy qenisa cu Supabase

Site static + bază de date + stocare poze în cloud. **Fără card**, **1 GB** pentru album foto, date persistente.

---

## Ce s-a schimbat

- **Nu mai există server Express** — totul merge prin Supabase
- **Evenimente, locuri, poze** → PostgreSQL + Storage
- **Deploy** → site static (Netlify, Cloudflare Pages, Vercel — toate gratuite)

---

## PARTEA 1 — Creează proiect Supabase (5 min)

1. Mergi la [supabase.com](https://supabase.com) → **Start your project** (fără card)
2. **New project**
   - Name: `qenisa`
   - Database password: notează-o undeva
   - Region: Frankfurt (sau cel mai apropiat)
3. Așteaptă ~2 min să se creeze proiectul

### Rulează schema

1. Supabase Dashboard → **SQL Editor** → **New query**
2. Copiază tot conținutul din `supabase/schema.sql`
3. **Run** — creează tabelele, politicile și datele demo

### Ia cheile API

1. **Project Settings** → **API**
2. Notează:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon public** key → `VITE_SUPABASE_ANON_KEY`

---

## PARTEA 2 — Configurează local

```powershell
cd C:\Users\Marius\Desktop\cadou_deni
copy .env.example .env
```

Editează `.env`:
```
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
```

Pornește:
```powershell
npm install
npm run dev
```

Deschide http://localhost:5173 — ar trebui să vezi evenimentele demo.

---

## PARTEA 3 — Deploy site static (gratuit)

Poți alege oricare — toate merg cu același build:

### Opțiunea A — Netlify (recomandat, fără card)

1. [netlify.com](https://netlify.com) → signup cu GitHub
2. **Add new site** → **Import from Git** → `motmar16/qenisa`
3. Setări build:

| Câmp | Valoare |
|------|---------|
| Build command | `npm run build` |
| Publish directory | `dist` |

4. **Environment variables** (Important!):
   - `VITE_SUPABASE_URL` = URL-ul tău Supabase
   - `VITE_SUPABASE_ANON_KEY` = cheia anon

5. **Deploy**

6. **Domain settings** → adaugă `qenisa.ro` (gratuit + SSL)

### Opțiunea B — Cloudflare Pages

1. [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create**
2. Connect GitHub → `motmar16/qenisa`
3. Build: `npm run build`, output: `dist`
4. Environment variables: aceleași 2 chei Supabase
5. Custom domain gratuit dacă DNS-ul e pe Cloudflare

### Opțiunea C — Vercel

1. [vercel.com](https://vercel.com) → import GitHub
2. Framework: Vite
3. Env vars: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
4. Deploy

---

## Spațiu album foto

| Plan Supabase | Stocare poze |
|---------------|--------------|
| Free | **1 GB** (~200–300 poze) |
| Max fișier | 50 MB |

Suficient pentru un album de cuplu. Dacă umpli 1 GB, poți șterge poze vechi sau upgrade ($25/lună).

---

## Limitare free tier

- Proiectul Supabase **se pune pe pauză** după **1 săptămână** fără activitate
- O vizită pe săptămână îl ține activ — pentru voi 2 e suficient
- Max **2 proiecte** gratuite

---

## Actualizări

```powershell
git add .
git commit -m "Modificare"
git push
```

Netlify/Cloudflare/Vercel redeployează automat.

---

## Verificare finală

- [ ] Timeline — evenimente demo vizibile
- [ ] Adaugă eveniment nou — persistă după refresh
- [ ] Harta — locuri demo + adaugă unul
- [ ] Album — upload poză — vizibilă după refresh
- [ ] Verifică în Supabase Dashboard → **Table Editor** și **Storage**

---

## Cost total

| Serviciu | Cost |
|----------|------|
| Supabase (date + 1GB poze) | 0€ |
| Netlify / Cloudflare / Vercel | 0€ |
| Domeniu qenisa | ~10–15€/an |
| Card necesar | **Nu** |

---

## Probleme frecvente

### Banner galben „Supabase nu e configurat”
- Verifică fișierul `.env` local
- Pe hosting: verifică env vars în dashboard

### Upload poze eșuează
- Verifică că ai rulat `schema.sql` (bucket `photos` + policies)
- Verifică **Storage** în Supabase Dashboard

### Date goale după schema
- Rulează din nou INSERT-urile din `schema.sql` (sau adaugă manual)

### Proiect Supabase pe pauză
- Deschide Dashboard → **Restore project** (gratuit)
