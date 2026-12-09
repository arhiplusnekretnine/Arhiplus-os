# Arhiplus OS — Operations Runbook

## Local pilot start
1. Start Docker Desktop and WSL2.
2. Start dashboard from repository root: `docker compose up -d homepage`.
3. Start CRM using the current official Frappe CRM local development guide.
4. Start Paperless from `deploy/paperless` only after creating its private .env.
5. Start Activepieces from `deploy/activepieces` only after creating its private .env.
6. Check containers: `docker compose ps` in each deployment directory.
7. Keep all services local-only.

## Stop
Run `docker compose down` in each module directory. This stops containers but retains named volumes. Do not use `down -v` unless intentionally destroying all local test data.

## Backup principles
- Back up database and uploaded document volumes, not only configuration files.
- Back up each module's .env secrets separately in a secure password manager or encrypted backup.
- Encrypt backups and store at least one copy off the workstation.
- Never commit backup archives or .env files to Git.
- Test restore to a separate disposable environment before declaring backup valid.

## Health checks
- Homepage: open http://localhost:3000.
- CRM: open the URL from the current official Frappe CRM setup guide.
- Paperless: open http://localhost:8001.
- Activepieces: run `curl http://localhost:8080/api/v1/health`.

## Incident response
1. Stop affected automation to prevent repeated external actions.
2. Preserve logs and timestamps.
3. Revoke/rotate potentially exposed credentials.
4. Restore only from known-good backups.
5. Record impact, affected records, remediation and approvals.
6. Do not delete evidence of a suspected privacy/security incident.
