# Arhiplus OS

**Central operating system for Arhiplus d.o.o. Mostar.**

The goal is one controlled workspace for the real-estate agency, built by integrating proven software and adding only the Arhiplus-specific workflows that are genuinely missing.

## Current status

The project is in **local pilot preparation**. Homepage, Paperless-ngx and Activepieces configurations, local lifecycle scripts, business schemas, workflow specifications and fictional test fixtures are committed. GitHub Actions validation has passed for the existing configuration/schema checks. No services have yet been started on the user's Windows workstation and no runtime acceptance tests are complete. Do not enter real client data.

## Agreed direction
- Start locally on the Windows workstation through WSL2 and Docker Desktop.
- Prove CRM and archive workflows with fictional data before choosing and paying for production hosting.
- Frappe CRM is the first CRM proof-of-fit.
- Paperless-ngx is the planned document archive/OCR evaluation.
- Activepieces Community is the planned automation evaluation.
- Homepage is a navigation page only; it is not a security boundary or SSO.
- Move to a secured Linux VPS only after acceptance tests and explicit hosting approval.

## Business areas
- Real estate: enquiries, owners, buyers, properties, mandates, viewings, offers, negotiations, sales, commissions, reporting.
- Shared: contacts, documents, tasks, communications, staff, reminders, management reporting.
- Public web and property catalogue, media studio, AI assistant, marketing and channel integrations are specified but not yet implemented.

## Visual preview

A GitHub Pages deployment workflow is prepared for the public demo in `prototype/`. To publish it, set repository Settings → Pages → Build and deployment → Source to **GitHub Actions**. The published preview is public and uses fictional data only. It is not the production CRM.

![Arhiplus OS dashboard preview](docs/preview-dashboard.svg)

[Open dashboard prototype](prototype/index.html) · [Open interactive CRM demo](prototype/crm-demo.html) · [Preview instructions](prototype/README.md)

## Non-negotiable safeguards
- No public self-registration.
- No secrets, client data, contracts, identity documents, AML/KYC records, or production configuration in Git.
- AI distinguishes verified facts from suggestions and missing information.
- Human approval for legal, financial, advertising, appointment, price, offer, negotiation, and client-facing commitments.
- No automatic signing, spending, or binding commitments.
- Official APIs and permitted integrations only; no assumed portal automation.
- Backups must be restored successfully before production acceptance.

## Project documents
- [Business requirements](docs/REQUIREMENTS.md)
- [Feature preview](prototype/README.md)
- [Global portal and media platform research](docs/GLOBAL-PLATFORM-RESEARCH.md)
- [Application completion and production requirements](docs/APP-COMPLETION-PLAN.md)
- [Feature suggestions](docs/PRODUCT-ENHANCEMENTS.md)
- [Complete feature matrix](docs/FEATURE-COMPLETENESS-MATRIX.md)
- [Implementation backlog and exit gates](docs/IMPLEMENTATION-BACKLOG.md)
- [Unified workspace and data flow](docs/UNIFIED-WORKSPACE-AND-DATA-FLOW.md)
- [AI assistant specification](docs/AI-ASSISTANT-SPEC.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Technical decisions](docs/DECISIONS.md)
- [Delivery roadmap](docs/ROADMAP.md)
- [Security baseline](docs/SECURITY.md)
- [Integration register](docs/INTEGRATIONS.md)
- [Operating model](docs/OPERATING-MODEL.md)
- [Acceptance tests](docs/ACCEPTANCE-TESTS.md)
- [Windows local pilot setup](docs/LOCAL-SETUP-WINDOWS.md)
- [Local dashboard](docs/LOCAL-DASHBOARD.md)
- [Functional module specifications](docs/MODULES.md)
- [CRM field mapping](docs/CRM-FIELD-MAPPING.md)
- [CRM implementation plan](docs/CRM-IMPLEMENTATION-PLAN.md)
- [Document taxonomy](docs/DOCUMENT-TAXONOMY.md)
- [Data governance and retention](docs/DATA-GOVERNANCE.md)
- [Photo and video workflow](docs/MEDIA-WORKFLOW.md)
- [Portal and social publishing plan](docs/PORTAL-PUBLISHING-PLAN.md)
- [Role matrix](docs/ROLE-MATRIX.md)
- [Workflow catalog](docs/WORKFLOW-CATALOG.md)
- [AI prompt templates](docs/AI-PROMPTS.md)
- [Management reports](docs/REPORTS.md)
- [Integration security](docs/INTEGRATION-SECURITY.md)
- [Operations runbook](docs/OPERATIONS.md)
- [Production go-live checklist](docs/GO-LIVE-CHECKLIST.md)
- [Local pilot scripts](scripts/)
- [Structured data schemas](schemas/)

## Important repository warning
This repository is currently **public**. Keep it limited to generic source code and non-confidential documentation. Change it to **Private before adding confidential material or connecting production systems**.

## Next practical action
On the Windows PC, verify WSL2 and Docker Desktop, then run the isolated pilot described in docs/LOCAL-SETUP-WINDOWS.md. Do not connect email, WhatsApp, portals, the existing Arhiplus application, Neon, or S3 until each integration is separately approved.


## Novi razvojni dokumenti
- [Globalno istraživanje portala, CRM-ova i medijskih alata](docs/GLOBAL-PLATFORM-RESEARCH.md)
- [Potpuna CRM specifikacija](docs/CRM-FULL-SPEC.md)
- [Registar konektora i status pristupa](docs/CONNECTOR-REGISTER.md)
- [Integracijska arhitektura i priprema](docs/INTEGRATION-ADAPTERS.md)
- [Stanje implementacije i blokade](docs/BUILD-STATUS.md)

- [CRM PostgreSQL/Prisma model](database/README.md)
- [Server-side connector adapters](integrations/adapters/README.md)
- [Machine-readable connector registry](integrations/registry.yaml)

- [Full local pilot startup](docs/FULL-PILOT-START.md) — one command for all local services.
