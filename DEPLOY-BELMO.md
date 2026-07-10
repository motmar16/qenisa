# Deploy qenisa pe Belmo

Ghid pas cu pas — **fără card de credit**, mereu online, domeniu propriu gratuit.

---

## De ce Belmo (vs Render)

| | Belmo (free) | Render (free) |
|--|--------------|---------------|
| Card | Nu | Nu |
| Adoarme? | **Nu** — mereu pornit | Da, după 15 min |
| Cold start | Nu | 30–60 sec |
| Domeniu propriu | Da + SSL | Da + SSL |
| Config extra | **Nu** — zero fișiere | render.yaml opțional |

---

## Ce e deja pregătit în proiect

Belmo citește automat din `package.json`:
- **Build:** `npm run build`
- **Start:** `npm start`
- **Node:** 20 (din `.nvmrc` + `engines`)
- **Port:** `process.env.PORT` (Belmo îl setează)
- **Health check:** `/api/health`

**Nu trebuie** să modifici codul.

---

## Pasul 1 — Cod pe GitHub

Deja făcut: [github.com/motmar16/qenisa](https://github.com/motmar16/qenisa)

La modificări viitoare:
```powershell
git add .
git commit -m "Descriere"
git push
```

---

## Pasul 2 — Cont Belmo

1. Mergi la [belmo.io](https://belmo.io)
2. **Start free** → înregistrare (fără card)
3. **Connect GitHub** → autorizează accesul
4. Instalează **Belmo GitHub App** pe repo-ul `motmar16/qenisa`

---

## Pasul 3 — Deploy

1. Dashboard Belmo → **New Service** (sau **Deploy**)
2. Alege tip: **HTTP API / Web Service**
3. Repository: `motmar16/qenisa`
4. Branch: `main`
5. Belmo detectează automat Node.js + Express
6. Click **Deploy**

Deploy-ul durează ~2–4 minute.

---

## Pasul 4 — Testează

Belmo îți dă un URL gen:
```
https://qenisa.belmo.app
```
(sau similar — vezi în dashboard)

Verifică:
- [ ] Animația denisa → qenisa
- [ ] Timeline — adaugă eveniment
- [ ] Harta — adaugă loc
- [ ] Album — încarcă poză
- [ ] Health: `https://URL_TAU/api/health`

---

## Pasul 5 — Domeniu propriu

Când ai `qenisa.ro` / `qenisa.com`:

1. Belmo Dashboard → serviciul `qenisa` → **Custom Domain**
2. Adaugă `qenisa.ro` și `www.qenisa.ro`
3. Belmo îți arată înregistrările DNS — pune-le la registrar:

| Tip | Nume | Valoare |
|-----|------|---------|
| CNAME | `www` | adresa dată de Belmo |
| A / CNAME | `@` | conform instrucțiunilor Belmo |

4. SSL se activează automat

---

## Limitare importantă (plan gratuit)

Ca la majoritatea PaaS-urilor gratuite, **discul poate fi temporar**:
- evenimente, locuri, poze se pot pierde la **redeploy**
- pentru un cadou personal cu puține date, e OK la început
- soluție viitoare: Supabase pentru stocare permanentă

---

## Actualizări

La fiecare `git push` pe `main`, Belmo redeployează automat (dacă auto-deploy e activat).

---

## Probleme frecvente

### Deploy eșuează la build
- Verifică logs în Belmo Dashboard
- Rulează local: `npm install && npm run build`

### App nu răspunde
- Verifică că `scripts.start` e `node server/index.js`
- Verifică logs pentru erori

### Poze dispărute
- Normal la redeploy pe disc temporar
- Contactează-mă dacă vrei migrare la Supabase Storage

---

## Cost

| Ce | Preț |
|----|------|
| Belmo Starter (1 app, mereu ON) | 0€ |
| Domeniu | ~10–15€/an |
| SSL | 0€ |

---

## Următorul pas

1. [belmo.io](https://belmo.io) → signup
2. Connect GitHub → deploy `motmar16/qenisa`
3. Trimite-mi URL-ul live dacă ceva nu merge
