#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PAPERLESS_DIR="$ROOT/deploy/paperless"
ACTIVEPIECES_DIR="$ROOT/deploy/activepieces"

command -v openssl >/dev/null 2>&1 || { echo "OpenSSL is required."; exit 1; }

for f in "$PAPERLESS_DIR/.env" "$ACTIVEPIECES_DIR/.env"; do
  if [[ -e "$f" ]]; then
    echo "Refusing to overwrite existing secret file: $f"
    echo "Back it up securely and remove it manually only if you intend to regenerate credentials."
    exit 1
  fi
done

cp "$PAPERLESS_DIR/.env.example" "$PAPERLESS_DIR/.env"
cp "$ACTIVEPIECES_DIR/.env.example" "$ACTIVEPIECES_DIR/.env"

P_DB="$(openssl rand -hex 32)"
P_SECRET="$(openssl rand -hex 32)"
A_ENCRYPTION="$(openssl rand -hex 16)"
A_JWT="$(openssl rand -hex 32)"
A_DB="$(openssl rand -hex 32)"

sed -i "s/REPLACE_WITH_LONG_RANDOM_DATABASE_PASSWORD/$P_DB/" "$PAPERLESS_DIR/.env"
sed -i "s/REPLACE_WITH_AT_LEAST_50_RANDOM_CHARACTERS/$P_SECRET/" "$PAPERLESS_DIR/.env"
sed -i "s/REPLACE_WITH_32_HEX_CHARACTERS/$A_ENCRYPTION/" "$ACTIVEPIECES_DIR/.env"
sed -i "s/REPLACE_WITH_64_HEX_CHARACTERS/$A_JWT/" "$ACTIVEPIECES_DIR/.env"
sed -i "s/REPLACE_WITH_LONG_RANDOM_DATABASE_PASSWORD/$A_DB/" "$ACTIVEPIECES_DIR/.env"

chmod 600 "$PAPERLESS_DIR/.env" "$ACTIVEPIECES_DIR/.env"
echo "Created private local .env files. They are ignored by Git."
echo "Back up these files securely; Activepieces encryption key is required to decrypt saved connections."
