#!/bin/bash
set -euo pipefail

# Configurează nginx + SSL pentru domeniu
# Utilizare: sudo bash deploy/setup-domain.sh qenisa.ro

DOMAIN="${1:-}"

if [ -z "$DOMAIN" ]; then
  echo "Utilizare: sudo bash deploy/setup-domain.sh DOMENIUL_TAU"
  echo "Exemplu:   sudo bash deploy/setup-domain.sh qenisa.ro"
  exit 1
fi

CONF="/etc/nginx/sites-available/qenisa"
sed "s/DOMAIN/$DOMAIN/g" /var/www/qenisa/deploy/nginx-qenisa.conf > "$CONF"

ln -sf "$CONF" /etc/nginx/sites-enabled/qenisa
rm -f /etc/nginx/sites-enabled/default

nginx -t
systemctl reload nginx

echo "→ Obțin certificat SSL pentru $DOMAIN și www.$DOMAIN..."
certbot --nginx -d "$DOMAIN" -d "www.$DOMAIN" --register-unsafely-without-email --non-interactive --agree-tos --redirect

echo ""
echo "=== Domeniu configurat ==="
echo "Site live la: https://$DOMAIN"
