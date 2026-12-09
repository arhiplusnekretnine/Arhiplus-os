#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
echo "=== Homepage ==="
(cd "$ROOT" && docker compose ps)
echo
echo "=== Paperless-ngx ==="
(cd "$ROOT/deploy/paperless" && docker compose ps)
echo
echo "=== Activepieces ==="
(cd "$ROOT/deploy/activepieces" && docker compose ps)
echo
echo "=== HTTP checks ==="
for url in http://localhost:3000 http://localhost:8001 http://localhost:8080/api/v1/health; do
  if curl --silent --show-error --fail --max-time 5 "$url" >/dev/null; then
    echo "OK   $url"
  else
    echo "WAIT $url (not ready or not started)"
  fi
done
