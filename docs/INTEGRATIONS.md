# Arhiplus OS — Integration Register

No integration is considered available until its official API, permissions, terms, and test account have been verified.

| System/channel | Intended purpose | Current status | Gate / notes |
|---|---|---|---|
| Frappe CRM | Leads, contacts, pipeline, activities | Selected for proof-of-fit | Test API, permissions, backup, restore |
| Paperless-ngx | Document archive and OCR | Local Docker pilot configured | OCR quality, admin setup, permissions and restore test |
| Activepieces Community | Workflow automation | Local Docker pilot configured | Community-license scope; current upstream image, Postgres/Redis, outbound integrations, secrets and restore test |
| Homepage | Central navigation | Local Docker configuration committed | Loopback-only; not an auth boundary |
| Email | Enquiry intake and approved messages | Not connected | Choose provider/mailbox and test OAuth/IMAP/SMTP/API |
| WhatsApp | Enquiries and client communications | Not connected | Verify WhatsApp Business eligibility, provider, templates, and charges |
| Facebook / Instagram | Enquiries and publishing | Not connected | Verify business ownership, app permissions, review, and account security |
| OLX.ba | Property listings | Not verified | Confirm official API/feed or permitted workflow; no scraping assumption |
| GoHome | Property listings | Not verified | Confirm official API/feed and terms |
| Nekretnine.ba | Property listings | Not verified | Confirm official API/feed and terms |
| Indomio | Property listings | Not verified | Confirm official API/feed and terms |
| BH Nekretnine | Property listings | Not verified | Confirm official API/feed and terms |
| Retrica | Listing distribution (as requested) | Not verified | Identify exact service/product and supported integration |
| Existing Arhiplus app / Neon / S3 | Possible migration or integration | Explicitly out of scope | No access or migration without separate approval |

## Local pilot deployment notes
- Homepage: root `docker-compose.yml`, `http://localhost:3000`.
- Paperless-ngx: `deploy/paperless/docker-compose.yml`, `http://localhost:8001`.
- Activepieces Community: `deploy/activepieces/docker-compose.yml`, `http://localhost:8080`.
- Frappe CRM development stack: fetched from the official upstream repository by `scripts/setup-crm-dev.sh`, `http://crm.localhost:8000/crm`.

These are local pilot configurations, not deployed production services. The Activepieces worker uses `http://app` for its internal connection; its browser URL remains localhost. Activepieces requires outbound network access for approved connectors, while its database and Redis remain unpublished.

## Integration approval checklist
For each connection, record:
- Business owner and purpose.
- Official API or documented permitted method.
- Required scopes and least-privilege account.
- Fees, limits, and contractual terms.
- Data sent and received, retention, and deletion.
- Duplicate prevention, retries, logs, and manual override.
- Human approval points.
- Test results and rollback method.
