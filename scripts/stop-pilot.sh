#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
echo "Stopping Activepieces..."
(cd "$ROOT/deploy/activepieces" && docker compose down)
echo "Stopping Paperless..."
(cd "$ROOT/deploy/paperless" && docker compose down)
echo "Stopping Homepage..."
(cd "$ROOT" && docker compose down)
echo "Stopped. Named volumes were retained. Do not use 'down -v' unless intentionally deleting test data."
