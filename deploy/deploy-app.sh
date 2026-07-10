#!/bin/bash
set -euo pipefail

# Deploy sau update aplicație qenisa
# Rulează din /var/www/qenisa: bash deploy/deploy-app.sh

APP_DIR="/var/www/qenisa"
cd "$APP_DIR"

echo "=== Deploy qenisa ==="

if [ ! -f package.json ]; then
  echo "Eroare: rulează din directorul proiectului ($APP_DIR)"
  exit 1
fi

echo "→ npm install..."
npm install

echo "→ npm run build..."
npm run build

echo "→ Curățare dependențe dev..."
npm prune --omit=dev

echo "→ PM2 restart..."
if pm2 describe qenisa > /dev/null 2>&1; then
  pm2 restart ecosystem.config.cjs
else
  pm2 start ecosystem.config.cjs
fi

pm2 save

# PM2 la boot
pm2 startup systemd -u "${USER}" --hp "$HOME" 2>/dev/null || true

echo ""
echo "=== Deploy complet ==="
echo "Verifică: curl http://127.0.0.1:3001/api/health"
