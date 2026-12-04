#!/usr/bin/env bash
# ============================================================
#  Olive Propagation 3D — local secure nginx setup
#  Usage: sudo ./deploy/local/setup-local-nginx.sh [site-root]
# ============================================================
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SITE_ROOT="${1:-$(cd "$HERE/../.." && pwd)}"
CERT_DIR="/etc/nginx/ssl/olive-propagation"
CONF_SRC="$HERE/nginx/olive-propagation.conf"
CONF_DST="/etc/nginx/sites-available/olive-propagation"

echo "→ Site root: $SITE_ROOT"

if [ ! -f "$SITE_ROOT/index.html" ]; then
  echo "✗ index.html not found in $SITE_ROOT" >&2
  exit 1
fi

if ! command -v nginx >/dev/null 2>&1; then
  echo "→ Installing nginx + openssl"
  apt-get update -qq
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq nginx openssl
fi

echo "→ Generating self-signed certificate"
mkdir -p "$CERT_DIR"
if [ ! -f "$CERT_DIR/olive.crt" ] || [ ! -f "$CERT_DIR/olive.key" ]; then
  openssl req -x509 -nodes -newkey rsa:2048 -days 825 \
    -keyout "$CERT_DIR/olive.key" \
    -out    "$CERT_DIR/olive.crt" \
    -subj   "/C=TN/ST=Tunis/L=Tunis/O=Hazem Soussi/CN=localhost" \
    -addext "subjectAltName=DNS:localhost,IP:127.0.0.1" >/dev/null 2>&1
fi
chmod 600 "$CERT_DIR/olive.key"
chmod 644 "$CERT_DIR/olive.crt"

echo "→ Rendering nginx vhost"
sed "s|__SITE_ROOT__|$SITE_ROOT|g" "$CONF_SRC" > "$CONF_DST"

ln -sfn "$CONF_DST" /etc/nginx/sites-enabled/olive-propagation
rm -f /etc/nginx/sites-enabled/default

echo "→ Testing configuration"
nginx -t

echo "→ Starting / reloading nginx"
if service nginx status >/dev/null 2>&1; then
  service nginx reload
else
  service nginx start
fi

sleep 1
echo
echo "✓ Local secure server is running"
echo "  HTTPS : https://localhost:8443/"
echo "  HTTP  : http://localhost:8080/  (301 → HTTPS)"
echo
echo "Certificate SHA-256 fingerprint:"
openssl x509 -in "$CERT_DIR/olive.crt" -noout -fingerprint -sha256 | sed 's/^/  /'
