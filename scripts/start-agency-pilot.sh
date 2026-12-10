#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
P_ENV="$ROOT/deploy/paperless/.env"
A_ENV="$ROOT/deploy/activepieces/.env"

echo "ARHIPLUS OS — full local pilot (fictional data only)"
echo "This starts Homepage, Paperless, Activepieces and the separate Frappe CRM development stack."
echo "Do not use real client, contract, AML/KYC or identity data."
echo "Check workstation RAM/CPU/disk first. Docker Desktop must be running."

if [[ ! -f "$P_ENV" && ! -f "$A_ENV" ]]; then
  bash "$ROOT/scripts/generate-local-secrets.sh"
elif [[ ! -f "$P_ENV" || ! -f "$A_ENV" ]]; then
  echo "Only one local secret file exists. Stop and review it; refusing partial regeneration."
  exit 1
else
  echo "Existing local secrets detected; reusing them without displaying values."
fi

bash "$ROOT/scripts/start-pilot.sh"
bash "$ROOT/scripts/setup-crm-dev.sh"
bash "$ROOT/scripts/status-pilot.sh"
(
  cd "$ROOT/deploy/crm"
  docker compose ps
)

echo
echo "Local pilot requested. Verify every service health and change/remove development credentials."
echo "Homepage: http://localhost:3000"
echo "Paperless: http://localhost:8001"
echo "Activepieces: http://localhost:8080"
echo "Frappe CRM: http://crm.localhost:8000/crm"
echo "This is not a production deployment."
