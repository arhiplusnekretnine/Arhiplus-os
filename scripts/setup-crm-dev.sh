#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CRM_DIR="$ROOT/deploy/crm"
BASE="https://raw.githubusercontent.com/frappe/crm/develop/docker"

command -v docker >/dev/null 2>&1 || { echo "Docker CLI not found."; exit 1; }
command -v curl >/dev/null 2>&1 || { echo "curl is required."; exit 1; }
docker compose version >/dev/null

mkdir -p "$CRM_DIR"
if [[ ! -s "$CRM_DIR/docker-compose.yml" ]]; then
  echo "Downloading official Frappe CRM development Compose file..."
  curl -fsSL --retry 3 "$BASE/docker-compose.yml" -o "$CRM_DIR/docker-compose.yml"
fi
if [[ ! -s "$CRM_DIR/init.sh" ]]; then
  echo "Downloading official Frappe CRM initialization script..."
  curl -fsSL --retry 3 "$BASE/init.sh" -o "$CRM_DIR/init.sh"
fi

cd "$CRM_DIR"
echo "Validating official Frappe CRM Compose configuration..."
docker compose config >/dev/null
echo "Starting the official Frappe CRM local development stack..."
docker compose up -d
echo
echo "CRM stack started. Wait for initialization, then open:"
echo "http://crm.localhost:8000/crm"
echo "Development credentials in the official guide are Administrator / admin."
echo "Change the password immediately. Never expose this development instance publicly."
echo "This is a disposable local test environment, not a production deployment."
