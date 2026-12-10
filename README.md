# Arhiplus OS

**Central operating system for Arhiplus d.o.o. Mostar.**

The goal is one controlled workspace for the real-estate agency and project bureau, built by integrating proven software and adding only the Arhiplus-specific workflows that are genuinely missing.

## Current status

Foundation and delivery plan are committed. The project is in the **local pilot preparation** stage. Homepage, Paperless-ngx and Activepieces configurations, local lifecycle scripts, business schemas and workflow specifications are committed. No services have yet been started or runtime tests completed; no real client data should be entered.

## Agreed direction
- Start locally on the Windows workstation through WSL2 and Docker Desktop.
- Prove the CRM workflow with fictional data before choosing and paying for production hosting.
- Frappe CRM is the first CRM proof-of-fit.
- Paperless-ngx is the planned document archive/OCR evaluation.
- Activepieces Community is the planned automation evaluation.
- Homepage is a navigation page only; it is not a security boundary.
- Move to a secured Linux VPS only after acceptance tests and explicit hosting approval.

## Business areas
- Real estate: enquiries, owners, buyers, properties, mandates, viewings, offers, negotiations, sales, commissions, reporting.
- Project bureau: clients, projects, contracts, design stages, deliverables, supervision, consultants, costs, approvals.
- Shared: contacts, documents, tasks, communications, staff, reminders, management reporting.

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
This repository is currently public until the owner changes its visibility. Keep it limited to generic source code and non-confidential documentation. Change it to **Private before adding any confidential material or connecting production systems**.

## Next practical action
On the Windows PC, install/verify WSL2 and Docker Desktop. Then run the isolated Frappe CRM proof-of-fit described in the roadmap. Do not connect email, WhatsApp, portals, the existing Arhiplus application, Neon, or S3 until each integration is separately approved.
