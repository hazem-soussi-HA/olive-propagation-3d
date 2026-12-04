# Local secure server (nginx + HTTPS)

Serves the simulation from this machine over **TLS 1.2/1.3** with a self-signed
certificate, HTTP→HTTPS redirect, security headers, and locked-down routes.

## Quick start

```bash
sudo ./deploy/local/setup-local-nginx.sh
```

Then open:

| URL | Purpose |
| --- | --- |
| **https://localhost:8443/** | the simulation (HTTPS) |
| http://localhost:8080/ | redirects to HTTPS |

The script is idempotent: it reuses the existing certificate and reloads nginx.

## What it configures

- **vhost:** `/etc/nginx/sites-available/olive-propagation` → `sites-enabled`
- **certificate:** `/etc/nginx/ssl/olive-propagation/olive.{crt,key}`
- **logs:** `/var/log/nginx/olive-propagation.{access,error}.log`
- **TLS:** TLS 1.2 + 1.3, ECDHE + AES-GCM / ChaCha20, HTTP/2
- **headers:** `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy`, `COOP`, `CORP`, and a CSP that allows only this origin
  (Three.js and mp4-muxer are vendored under `vendor/`, so no external origin is needed)
- **routes:** `archive/`, dotfiles, `README.md`, `*.yml`, `*.json`, `*.sh` return 404;
  only `GET`/`HEAD` are accepted
- **index.html:** `Cache-Control: no-cache`, so edits appear on refresh

## The certificate warning

The certificate is self-signed, so the browser shows a warning once. This is expected
for a local server.

- **Chrome / Edge:** *Advanced* → *Proceed to localhost (unsafe)*.
- **Firefox:** *Advanced* → *Accept the Risk and Continue*.
- **Windows trust store (optional, removes the warning):**

```bash
# From WSL, copy the certificate to Windows:
cp /etc/nginx/ssl/olive-propagation/olive.crt \
   "/mnt/c/Users/HP/Desktop/olive-propagation.crt"
```

```powershell
# Then, in an Administrator PowerShell:
certutil -addstore -f "ROOT" C:\Users\HP\Desktop\olive-propagation.crt
```

> Only trust this certificate on your own machine. Never reuse it in production.

## Operations

```bash
sudo service nginx status     # is it running?
sudo service nginx reload     # after editing the vhost
sudo service nginx restart    # full restart
sudo nginx -t                 # validate configuration

sudo tail -f /var/log/nginx/olive-propagation.access.log
sudo tail -f /var/log/nginx/olive-propagation.error.log
```

## Use ports 80 / 443 instead

Edit `deploy/local/nginx/olive-propagation.conf` before running the script:

```nginx
listen 80;                 # was 8080
listen 443 ssl http2;      # was 8443
# and in the redirect: https://$host$request_uri
```

Then re-run the setup script.

## Add HTTP Basic Auth (optional)

```bash
sudo apt-get install -y apache2-utils
sudo htpasswd -c /etc/nginx/.htpasswd hazem
```

Inside the HTTPS `server { ... }` block add:

```nginx
auth_basic           "Olive Propagation 3D";
auth_basic_user_file /etc/nginx/.htpasswd;
```

Reload nginx afterwards.

## Notes

- nginx 1.24 uses `listen 8443 ssl http2;`. On nginx ≥ 1.25.1 you may replace it
  with `listen 8443 ssl;` + `http2 on;`.
- `sendfile off;` is intentional: the project lives on `/mnt/c` (drvfs), where
  `sendfile` can serve stale or empty responses.
- systemd is not active in this WSL environment, so the init script
  (`service nginx ...`) is used. On a normal server, use `systemctl`.
