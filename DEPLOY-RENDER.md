# Deploy qenisa pe Render

Ghid pas cu pas — **fără card de credit**, domeniu propriu opțional.

---

## Înainte să începi

**Limitare importantă (plan gratuit):**
- Site-ul „adoarme” după 15 min fără vizitatori (pornește în ~30–60 sec)
- **Datele și pozele se pot pierde** la redeploy sau restart Render (discul e temporar)
- Pentru un cadou personal cu puține poze, e OK să testezi așa

---

## Pasul 1 — Pune codul pe GitHub

Pe PC, în PowerShell:

```powershell
cd C:\Users\Marius\Desktop\cadou_deni

# Dacă nu ai repo GitHub încă, creează unul pe github.com (nume: qenisa)
# Apoi:
git add .
git commit -m "Pregatire deploy Render"
git branch -M main
git remote add origin https://github.com/TU_USER/qenisa.git
git push -u origin main
```

Înlocuiește `TU_USER` cu username-ul tău GitHub.

---

## Pasul 2 — Cont Render

1. Mergi la [render.com](https://render.com)
2. **Get Started** → înregistrare cu **GitHub** (nu cere card)
3. Autorizează accesul la repository-ul `qenisa`

---

## Pasul 3 — Creează Web Service

### Varianta A — Automat (cu render.yaml)

1. Dashboard → **New +** → **Blueprint**
2. Conectează repo-ul `qenisa`
3. Render detectează `render.yaml` automat
4. **Apply**

### Varianta B — Manual

1. Dashboard → **New +** → **Web Service**
2. Conectează repo-ul `qenisa`
3. Completează:

| Câmp | Valoare |
|------|---------|
| Name | `qenisa` |
| Region | Frankfurt (sau cel mai apropiat) |
| Branch | `main` |
| Runtime | `Node` |
| Build Command | `npm install && npm run build` |
| Start Command | `npm start` |
| Instance Type | **Free** |

4. **Create Web Service**

Deploy-ul durează ~3–5 minute.

---

## Pasul 4 — Testează

După deploy, Render îți dă un URL gen:

```
https://qenisa.onrender.com
```

Verifică:
- [ ] Animația denisa → qenisa în header
- [ ] Timeline — adaugă un eveniment
- [ ] Harta — adaugă un loc
- [ ] Album — încarcă o poză

Health check: `https://qenisa.onrender.com/api/health`

---

## Pasul 5 — Domeniu propriu (opțional)

Când ai cumpărat `qenisa.ro` / `qenisa.com`:

1. Render → serviciul `qenisa` → **Settings** → **Custom Domains**
2. Adaugă `qenisa.ro` și `www.qenisa.ro`
3. Render îți arată ce DNS să pui la registrar:

| Tip | Nume | Valoare |
|-----|------|---------|
| CNAME | `www` | `qenisa.onrender.com` |
| A sau ALIAS | `@` | IP/înregistrare de la Render |

4. SSL (HTTPS) se activează **automat** în câteva minute

---

## Actualizări ulterioare

La fiecare `git push` pe `main`, Render redeployează automat:

```powershell
git add .
git commit -m "Descriere modificare"
git push
```

---

## Probleme frecvente

### Build eșuează
- Verifică **Logs** în Render Dashboard
- Asigură-te că `npm run build` merge local

### Site lent la prima vizită
- Normal pe plan gratuit (cold start) — așteaptă 30–60 sec

### Pozele dispărute după redeploy
- Normal pe free tier — discul e temporar
- Soluție viitoare: Supabase Storage sau upgrade Render cu disk

### „Application failed to respond”
- Verifică că `Start Command` e `npm start`
- Verifică logs pentru erori Node

---

## Cost

| Ce | Preț |
|----|------|
| Render Web Service (Free) | 0€ |
| Domeniu | ~10–15€/an |
| SSL | 0€ |

---

## Următorul pas

1. Push pe GitHub
2. Deploy pe Render
3. Trimite-mi URL-ul `*.onrender.com` dacă ceva nu merge — te ajut la debug
