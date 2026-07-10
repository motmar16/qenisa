#!/bin/bash
set -euo pipefail

# Prima configurare pe serverul Oracle Cloud (Ubuntu 22.04/24.04)
# Rulează ca root sau cu sudo: bash deploy/setup-server.sh

echo "=== Setup server qenisa ==="

export DEBIAN_FRONTEND=noninteractive

apt-get update
apt-get upgrade -y

# Node.js 20 LTS
if ! command -v node &> /dev/null; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt-get install -y nodejs
fi

# nginx, certbot, git, firewall
apt-get install -y nginx certbot python3-certbot-nginx git ufw

# PM2
npm install -g pm2

# Directoare aplicație
mkdir -p /var/www/qenisa
mkdir -p /var/log/qenisa
chown -R "$SUDO_USER:${SUDO_USER:-ubuntu}" /var/www/qenisa /var/log/qenisa 2>/dev/null || true

# Firewall — deschide SSH, HTTP, HTTPS
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
echo "y" | ufw enable || true

# iptables Oracle Cloud (uneori blochează porturile chiar dacă ufw e ok)
iptables -I INPUT 6 -m state --state NEW -p tcp --dport 80 -j ACCEPT 2>/dev/null || true
iptables -I INPUT 6 -m state --state NEW -p tcp --dport 443 -j ACCEPT 2>/dev/null || true
netfilter-persistent save 2>/dev/null || true

echo ""
echo "=== Setup complet ==="
echo "Node: $(node -v)"
echo "npm:  $(npm -v)"
echo ""
echo "Următorii pași:"
echo "  1. Clonează proiectul în /var/www/qenisa"
echo "  2. Rulează: bash deploy/deploy-app.sh"
echo "  3. Configurează nginx + SSL (vezi DEPLOY-ORACLE.md)"
