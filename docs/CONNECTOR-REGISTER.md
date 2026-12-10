# ARHIPLUS OS — Registar konektora
Statusi: NOT_RESEARCHED, RESEARCHED, ACCESS_REQUEST_REQUIRED, CONFIG_READY, SANDBOX_TEST, ACTIVE, BLOCKED, DISABLED. ACTIVE znači potvrđen end-to-end test, ne samo dokumentaciju.

| Konektor | Status | Način | Sljedeći korak |
|---|---|---|---|
| OLX.ba | ACCESS_REQUEST_REQUIRED | Partner API | Potvrditi integratora/partnerski put, uslove i sandbox. |
| Indomio | ACCESS_REQUEST_REQUIRED | REST/XML | Zatražiti test agenciju i testirati create/update/unpublish. |
| GoHome | RESEARCHED | Web indexing | Prijaviti web stranicu i pratiti indeksiranje. |
| Doma.ba | ACCESS_REQUEST_REQUIRED | XML/CSV feed | Zatražiti test import i mapiranje. |
| Nekretnine.ba | ACCESS_REQUEST_REQUIRED | Nepoznato | Tražiti službenu specifikaciju. |
| BH Nekretnine | ACCESS_REQUEST_REQUIRED | Nepoznato | Tražiti službenu specifikaciju. |
| Meta | ACCESS_REQUEST_REQUIRED | Graph API/Webhooks | Business Portfolio, app permissions, review. |
| WhatsApp Business | ACCESS_REQUEST_REQUIRED | Cloud API/BSP | Verifikacija, broj, opt-in, template i cijene. |
| E-mail | CONFIG_READY | OAuth/API ili IMAP/SMTP | Odabrati poslovnog providera. |
| Pedra AI | ACCESS_REQUEST_REQUIRED | REST API | API key, cijena kredita i pilot. |
| Matterport | ACCESS_REQUEST_REQUIRED | 3D tours | Plan, capture oprema, API prava. |
| Paperless-ngx | CONFIG_READY | Self-hosted | Lokalni OCR i restore test. |
| Activepieces | CONFIG_READY | Self-hosted | Pilot, tajne i odobreni workflowi. |
| Frappe CRM | CONFIG_READY | Self-hosted pilot | Test lead/contact/task/API/permissions. |

## Tehnički ugovor
Svaki adapter mora imati capability declaration, credential validation, health check, canonical field mapping, create/update/deactivate, webhook verification, idempotency, rate-limit handling, bounded retries, audit event, correlation ID, dead-letter/manual retry i kill switch.

## Portal flow
DRAFT → FACTS_VERIFIED → MEDIA_READY → INTERNAL_REVIEW → APPROVED → QUEUED → PUBLISHED → UPDATE_PENDING / WITHDRAW_PENDING → UNPUBLISHED / ERROR.

Svaki portal čuva external ID, payload hash, odobrenu verziju, vrijeme zadnjeg uspjeha, grešku i broj pokušaja.

## Lead intake
Verify source → normalize phone/email → dedupe → upsert → assign agent → SLA task → audit. Ne kreirati duplikate kod ponovljenih webhookova.

## Tajne
Samo server-side secret store / ignorisani .env. Placeholderi: DATABASE_URL, AUTH_SECRET, S3_ENDPOINT, S3_BUCKET, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY, OLX_API_CLIENT_ID, OLX_API_CLIENT_SECRET, INDOMIO_USERNAME, INDOMIO_PASSWORD, PEDRA_API_KEY, META_APP_SECRET, WHATSAPP_ACCESS_TOKEN, SMTP_PASSWORD. Nikada ne commitovati stvarne vrijednosti.

