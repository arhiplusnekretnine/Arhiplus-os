# Arhiplus OS — Operations Runbook

## Local pilot start
1. Start Docker Desktop and WSL2.
2. From repository root, run `bash scripts/generate-local-secrets.sh` once. It refuses to overwrite existing .env files.
3. Run `bash scripts/start-pilot.sh` to validate and start Homepage, Paperless-ngx and Activepieces.
4. Run `bash scripts/setup-crm-dev.sh` to download and start the official Frappe CRM development stack.
5. Run `bash scripts/status-pilot.sh` and inspect logs for any unhealthy service.
6. Keep all services local-only. On low-resource hardware, start fewer services at a time.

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
- CRM: open http://crm.localhost:8000/crm after its containers finish initialization.
- Paperless: open http://localhost:8001.
- Activepieces: run `curl http://localhost:8080/api/v1/health`.

## Incident response
1. Stop affected automation to prevent repeated external actions.
2. Preserve logs and timestamps.
3. Revoke/rotate potentially exposed credentials.
4. Restore only from known-good backups.
5. Record impact, affected records, remediation and approvals.
6. Do not delete evidence of a suspected privacy/security incident.
