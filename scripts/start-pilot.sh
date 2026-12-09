#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
command -v docker >/dev/null 2>&1 || { echo "Docker CLI not found. Start Docker Desktop and WSL integration."; exit 1; }
docker compose version >/dev/null

for f in "$ROOT/deploy/paperless/.env" "$ROOT/deploy/activepieces/.env"; do
  [[ -f "$f" ]] || { echo "Missing $f. Run: bash scripts/generate-local-secrets.sh"; exit 1; }
done

echo "Validating Homepage configuration..."
(cd "$ROOT" && docker compose config >/dev/null)
echo "Validating Paperless configuration..."
(cd "$ROOT/deploy/paperless" && docker compose config >/dev/null)
echo "Validating Activepieces configuration..."
(cd "$ROOT/deploy/activepieces" && docker compose config >/dev/null)

echo "Starting Homepage..."
(cd "$ROOT" && docker compose up -d homepage)
echo "Starting Paperless-ngx..."
(cd "$ROOT/deploy/paperless" && docker compose up -d)
echo "Starting Activepieces Community..."
(cd "$ROOT/deploy/activepieces" && docker compose up -d)

echo
echo "Pilot services requested. Check status with: bash scripts/status-pilot.sh"
echo "Homepage:     http://localhost:3000"
echo "Paperless:    http://localhost:8001"
echo "Activepieces: http://localhost:8080"
echo "CRM is separate: follow docs/CRM-IMPLEMENTATION-PLAN.md and the official Frappe guide."
echo "These are local pilot services only. Do not enter real client or AML/KYC data."
