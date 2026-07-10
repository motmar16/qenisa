# Deploy qenisa pe Oracle Cloud — ghid complet

Site-ul rulează pe un server Ubuntu gratuit (Oracle Always Free), cu nginx + SSL + domeniu propriu.

---

## Ce vei avea la final

- `https://qenisa.ro` (sau domeniul tău)
- Date persistente (evenimente, locuri, poze)
- HTTPS gratuit (Let's Encrypt)
- Server gratuit pe termen lung

---

## PARTEA 1 — Oracle Cloud (cont + server)

### 1.1 Creează cont Oracle Cloud
1. Mergi la [cloud.oracle.com](https://cloud.oracle.com)
2. **Start for free** → verificare card (nu te taxează dacă rămâi în Always Free)
3. Alege regiune apropiată (ex. Frankfurt)

### 1.2 Creează VM (instanță)
1. **Compute → Instances → Create instance**
2. Nume: `qenisa-server`
3. **Image:** Ubuntu 22.04 sau 24.04
4. **Shape:** `VM.Standard.A1.Flex` (ARM — Always Free)
   - 1 OCPU, 6 GB RAM e suficient
5. **Networking:** lasă VCN default, bifează **Assign a public IPv4 address**
6. **SSH keys:** generează sau uploadează cheia ta publică
   - Pe Windows: `ssh-keygen -t ed25519` în PowerShell
   - Copiază conținutul din `~/.ssh/id_ed25519.pub`
7. **Create**

### 1.3 Deschide porturile (IMPORTANT!)
Oracle are firewall la 2 niveluri:

**A) Security List (în Oracle Console)**
1. **Networking → Virtual cloud networks** → VCN-ul tău
2. **Security Lists → Default Security List → Add Ingress Rules**
3. Adaugă:
   - Source `0.0.0.0/0`, TCP, Port `80`
   - Source `0.0.0.0/0`, TCP, Port `443`
   - Source `0.0.0.0/0`, TCP, Port `22` (SSH — de obicei există)

**B) Pe server** — scriptul `setup-server.sh` configurează ufw + iptables

### 1.4 Notează IP-ul public
În **Instances** → click pe instanță → **Public IP address** (ex. `123.45.67.89`)

---

## PARTEA 2 — Domeniu

### 2.1 Cumpără domeniul
Ex: `qenisa.ro` sau `qenisa.com` de la Porkbun, Namecheap, ROTLD.

### 2.2 Configurează DNS
La registrar, în zona DNS adaugă:

| Tip | Nume | Valoare | TTL |
|-----|------|---------|-----|
| A | `@` | IP-ul public Oracle | 300 |
| A | `www` | IP-ul public Oracle | 300 |

Așteaptă 5–30 min (uneori până la 24h) ca DNS să se propage.

Verifică: `ping qenisa.ro` → ar trebui să arate IP-ul Oracle.

---

## PARTEA 3 — Upload cod pe server

### Varianta A — GitHub (recomandat)

**Pe PC (Windows):**
```powershell
cd C:\Users\Marius\Desktop\cadou_deni
git remote add origin https://github.com/TU_USER/qenisa.git
git push -u origin master
```

**Pe server (SSH):**
```bash
ssh ubuntu@IP_PUBLIC
sudo mkdir -p /var/www/qenisa
sudo chown $USER:$USER /var/www/qenisa
git clone https://github.com/TU_USER/qenisa.git /var/www/qenisa
```

### Varianta B — Copiere directă (fără GitHub)
Pe Windows, din PowerShell:
```powershell
scp -r C:\Users\Marius\Desktop\cadou_deni ubuntu@IP_PUBLIC:/tmp/qenisa
```
Pe server:
```bash
sudo mv /tmp/qenisa /var/www/qenisa
sudo chown -R $USER:$USER /var/www/qenisa
```

---

## PARTEA 4 — Instalare pe server

Conectează-te prin SSH:
```bash
ssh ubuntu@IP_PUBLIC
cd /var/www/qenisa
```

### 4.1 Setup inițial (o singură dată)
```bash
chmod +x deploy/*.sh
sudo bash deploy/setup-server.sh
```

### 4.2 Deploy aplicație
```bash
bash deploy/deploy-app.sh
```

Verifică că merge:
```bash
curl http://127.0.0.1:3001/api/health
# → {"status":"ok",...}
```

### 4.3 Configurează domeniu + SSL
**După ce DNS-ul e propagat:**
```bash
sudo bash deploy/setup-domain.sh qenisa.ro
```
(înlocuiește `qenisa.ro` cu domeniul tău)

---

## PARTEA 5 — Verificare finală

1. Deschide `https://qenisa.ro` în browser
2. Testează Timeline, Harta, Album
3. Adaugă un eveniment și o poză — verifică că persistă după `pm2 restart qenisa`

---

## Comenzi utile pe server

```bash
# Status aplicație
pm2 status
pm2 logs qenisa

# Restart după modificări
cd /var/www/qenisa
git pull          # dacă folosești GitHub
bash deploy/deploy-app.sh

# Restart nginx
sudo systemctl reload nginx

# Reînnoire SSL (automat, dar poți forța)
sudo certbot renew
```

---

## Structură fișiere persistente

| Ce | Unde pe server |
|----|----------------|
| Evenimente | `/var/www/qenisa/server/events.json` |
| Locuri | `/var/www/qenisa/server/places.json` |
| Poze (metadata) | `/var/www/qenisa/server/photos.json` |
| Fișiere poze | `/var/www/qenisa/uploads/` |

**Backup recomandat:** copiază periodic `server/*.json` și `uploads/`.

---

## Probleme frecvente

### Site nu se deschide din exterior
- Verifică Security List (porturi 80, 443)
- Verifică `sudo ufw status`
- Verifică `curl http://127.0.0.1:3001/api/health` pe server

### SSL eșuează
- DNS trebuie să pointeze deja la IP-ul Oracle
- Așteaptă propagarea DNS înainte de `setup-domain.sh`

### Pozele nu se încarcă
- Verifică `client_max_body_size` în nginx (deja 12M)
- Verifică permisiuni: `chmod -R 755 /var/www/qenisa/uploads`

### PM2 nu pornește la reboot
```bash
pm2 startup
pm2 save
```

---

## Cost lunar

| Serviciu | Cost |
|----------|------|
| Oracle Cloud VM (Always Free) | 0€ |
| SSL Let's Encrypt | 0€ |
| Domeniu `.ro` / `.com` | ~10–15€/an |

---

## Următorul pas

1. Creează contul Oracle + VM
2. Cumpără domeniul
3. Spune-mi IP-ul public și domeniul — te ghidez live la pașii SSH dacă te blochezi undeva.
