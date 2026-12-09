# Activepieces Community — Arhiplus automation pilot

Official installation guide: https://www.activepieces.com/docs/install/options/docker-compose

## Start
From this directory in WSL:
```bash
cp .env.example .env
# Generate and insert unique secrets before starting.
docker compose config
docker compose up -d
docker compose ps
curl http://localhost:8080/api/v1/health
```
Open http://localhost:8080.

The official self-host guide requires Docker Compose v2 and at least 2 vCPU / 4 GB RAM. It requires valid AP_ENCRYPTION_KEY, AP_JWT_SECRET, PostgreSQL connection settings, and Redis settings. The worker uses the internal service URL http://app; the browser-facing URL remains http://localhost:8080. This pilot uses a separate PostgreSQL and Redis service. Back up the database volumes and the .env encryption/JWT secrets; the secrets are required to recover encrypted connections.

## First workflow (test only)
1. Trigger: a new fictional lead is created in the CRM.
2. Check whether a matching phone/email already exists.
3. If unique, create a follow-up task assigned to the responsible test agent.
4. Log the automation run and source record ID.
5. If CRM is unavailable, fail visibly and retry safely.
6. Do not send external email/messages during the first test.

## Guardrails
- Use Community features only unless a separate license is approved.
- Do not connect production mailboxes, WhatsApp, Meta, property portals, bank/payment accounts, or the old Arhiplus app without an approved integration plan.
- No workflow may auto-confirm viewings, sign/send contracts, change prices, negotiate, spend advertising budget, or make a financial/legal commitment.
- Add idempotency and a manual kill switch before enabling any workflow that changes CRM records.
- Keep the service local-only; no tunnel or public webhook for this pilot.
