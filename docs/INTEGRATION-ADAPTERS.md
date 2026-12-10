# Integracijska arhitektura i priprema

## Canonical-first
Arhiplus OS je izvor istine. Svaki provider mapira na canonical model; ne uvoditi vendor-specific kolone u osnovnu bazu.

## Adapter contract
Svaki adapter: id, displayName, capabilities, status, docsUrl, validateCredentials, healthCheck, mapProperty, publish/update/unpublish, fetchLeads/webhook, verifyWebhook, normalizeError. Sve operacije moraju imati idempotency, bounded retries, rate-limit, audit, correlation ID, kill switch i test fixture.

## Portal lifecycle
DRAFT → FACTS_VERIFIED → MEDIA_READY → REVIEW → APPROVED → QUEUED → PUBLISHED → UPDATE/WITHDRAW_PENDING → UNPUBLISHED/ERROR. Svaki kanal ima svoj external ID, payload hash, approval version, last sync i grešku.

## OLX / Indomio / GoHome / Doma
OLX: partner API; zahtijeva partner route, dozvole i test listing. Indomio: REST/XML; test kredencijali od podrške, create/update/unpublish test. GoHome: javni web katalog + prijava indeksiranja. Doma.ba: XML/CSV feed i dry-run. Nekretnine.ba/BH Nekretnine: placeholder dok ne dobijemo službenu specifikaciju.

## Media provider
Pedra se poziva samo sa servera. API key nikada ne ide u browser. Worker čita odobreni original iz privatnog storage-a, šalje transformaciju, sprema output privatno, čuva provider/operation/prompt/source hash/output hash/cost/disclosure, pa traži ljudsko odobrenje prije objave. Ne slati ID dokumente, ugovore, lica, registarske tablice ili privatne sadržaje vanjskom AI servisu bez posebnog odobrenja.

## Queue i webhooks
Verify HMAC/signature; odbaciti replay/stare timestampove; rate limit; odgovoriti brzo; obrada u pozadini. Job ima idempotency key, attempts, scheduled time, trace ID, status i safe error. Retry samo prolazne greške; permanent greške idu u dead-letter queue. Per-provider i globalni kill switch.

## Secrets
Local ignored .env; produkcija secret manager. Ključevi odvojeni za dev/test/prod, rotacija i revokacija dokumentovani. Nikada u Git, issue, browser storage, log ili screenshot.

## Acceptance
Test valid/invalid credentials, create/update/unpublish, duplicate webhook, replay, 429/5xx retry, timeout, outage, kill switch, mapping, photo constraints, audit, reconciliation i leak test.
