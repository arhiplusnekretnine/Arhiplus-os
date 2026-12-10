# Arhiplus OS — Architecture

## Architecture direction
Use a modular, integration-first design. A central start page gives staff one entry point, while each mature application remains responsible for its own core functions. Do not build a bespoke CRM, document archive, OCR engine, or automation platform unless a proven gap remains after evaluation.

## Selected pilot stack
| Capability | Pilot choice | Responsibility |
|---|---|---|
| CRM | Frappe CRM | Leads, contacts, sales activities, pipeline, follow-up |
| Document archive | Paperless-ngx (phase 2) | Original files, OCR, tags, searchable archive |
| Automation | Activepieces Community (phase 3) | Approved event-driven workflows |
| Start page | Homepage | Internal navigation and service links |
| Arhiplus-specific layer | Not yet built | Only approved cross-system data mapping and missing workflows |

Selections beyond the first CRM proof-of-fit remain conditional on testing and licensing review. See [technical decisions](DECISIONS.md).

## Prepared local pilot assets
- Root Homepage Compose and configuration, bound to loopback.
- Paperless-ngx Compose with PostgreSQL and Valkey, isolated internal network, local-only web port.
- Activepieces Community Compose with PostgreSQL/pgvector and Redis, local-only web port and outbound connectivity for approved integrations.
- Scripts to generate local secrets, start/status/stop the pilot, and fetch/start official Frappe CRM development files.
- JSON Schemas for agency contacts, properties, brokerage mandates, buyer requirements, viewings, offers, handovers, media, documents, publications, tasks, approvals and audit events.
- Workflow, role, document, AI prompt, reporting, and go-live specifications.
- GitHub Actions validation workflow. A workflow file being committed does not mean its checks have run; runtime validation remains outstanding.

## Deployment topology
### Pilot
Windows workstation with WSL2 and Docker Desktop. Run isolated evaluation instances with fictional data, local-only access, and no production credentials. Frappe's documented development Docker setup is for evaluation, not production.

### Production (later)
Dedicated Linux VPS after approval. Use pinned stable images, TLS, firewall, VPN or authenticated reverse proxy, least-privilege accounts, monitoring, encrypted off-host backups, and tested restore. Do not expose internal services or databases directly to the public internet.

## Application boundaries
- Frappe CRM owns lead/contact/pipeline records during the pilot.
- Paperless-ngx owns original document binaries and OCR derivatives if adopted.
- Activepieces owns workflow definitions and execution history.
- Homepage owns navigation configuration only.
- A future Arhiplus integration layer may map stable IDs and approved events. It must not become a second source of truth.

## Data domains
- Shared: people, organizations, staff, tasks, documents, communications, audit events.
- Real estate: properties, mandates, buyer requirements, viewings, offers, transactions, owner reports.
- Real-estate agency only: property inventory, mandates, buyer requirements, viewings, offers, transactions, commissions and owner reporting.

Every material property fact must have a source, verification date, responsible person, and verification status. Marketing uses only approved facts.

## Integration approach
Use documented APIs, webhooks, and supported connectors. Each integration must have an owner, purpose, permission scope, cost, rate-limit handling, duplicate prevention, logging, rollback, and human approval points. No scraping or unofficial portal automation is assumed.

## Security and AI boundaries
- No public self-registration.
- Separate staff accounts and least privilege.
- No real client data or secrets in Git.
- OCR/AI document links are suggestions until staff confirm.
- AI labels verified facts, suggestions, assumptions, and missing information.
- Human approval required for legal documents/statements, paid ads, sensitive owner reports, viewings, pricing, offers, negotiations, signatures, and financial commitments.
- AI never signs, spends, or makes binding commitments.

## Deferred decisions
- Production VPS provider, budget, and data region.
- Domain and access gateway.
- Identity/SSO.
- Document retention and backup policy.
- Portal, email, WhatsApp, and social API access.
- Final real-estate system of record.
- Local privacy, AML/KYC, and records-retention requirements.

These are deliberately deferred until the pilot provides evidence and the owner approves the costs and access.
