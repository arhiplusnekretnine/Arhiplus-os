# Arhiplus OS — Technical Decisions

Status: initial decisions for a local pilot. Revisit only when evidence or requirements change.

## D-001 — Delivery strategy
**Decision:** Build and validate locally first, then move the tested system to a secured Linux VPS.

**Reason:** No hosting budget or provider was approved. Local-first avoids recurring cost while workflows and resource needs are validated. Production data must not be stored on an ordinary workstation without documented backup, access control, disk encryption, and restore testing.

## D-002 — Core CRM
**Decision:** Use Frappe CRM as the first CRM candidate and run a proof-of-fit before customizing.

**Reason:** It has an official self-hosting path and Docker-based development setup. Use the stable production image for a real deployment; the documented development Docker setup is for evaluation only. Do not treat demo credentials as production credentials.

**Acceptance test:** Create a fictional lead, assign an agent, record source and follow-up, convert it through the supported CRM workflow, and export/restore a backup. Confirm role permissions before entering real data.

## D-003 — Document archive
**Decision:** Evaluate Paperless-ngx after CRM basics work. It is the document archive/OCR system, not a substitute for CRM records.

**Reason:** It provides searchable OCR and document classification. Its supported deployment is Linux/Docker; bare-metal Windows is not supported. Test Bosnian/Croatian/Serbian Latin OCR quality with sample documents before deciding on production use.

**Acceptance test:** Import fictional PDFs and scans, verify OCR, metadata, permissions, export, and restore. Human review is required before linking a document to a client, property, or case.

## D-004 — Automation
**Decision:** Evaluate Activepieces Community after the CRM and document archive are stable.

**Reason:** Its core is MIT-licensed; enterprise/cloud features are commercially licensed. Use only Community-licensed functionality unless a separate license is approved. Prefer Docker Compose with PostgreSQL and Redis for a durable deployment.

**Acceptance test:** A test-only workflow creates a follow-up task from a fictional lead. Retries, duplicate prevention, logs, and manual disablement must be verified.

## D-005 — Central launch page
**Decision:** Use Homepage as a navigation dashboard only, not as an authentication boundary or business data store.

**Security:** Never expose it directly to the public internet. Put it behind the same trusted VPN/authenticated reverse proxy as the internal services.

## D-006 — Deployment
**Decision:** Windows workstation + WSL2 + Docker Desktop for the pilot; Linux VPS for production after acceptance tests.

**Production baseline:** Linux host, supported Docker Engine/Compose, TLS, VPN or strong identity-aware access, firewall, separate service accounts, encrypted backups stored off-host, monitoring, patch schedule, and documented restore test.

## D-007 — Data and identity
**Decision:** Each application remains authoritative for its own records until a documented integration is approved. No uncontrolled bidirectional sync.

- CRM: leads, people/organizations, sales pipeline, activities.
- Paperless-ngx: original files, OCR text, archive metadata.
- Activepieces: automation definitions and execution logs.
- Arhiplus-specific integration layer (future): stable cross-system IDs, mappings, audit events, and approved business rules.

No shared login/SSO is promised until the selected products and identity provider are tested.

## D-008 — Existing systems
**Decision:** Do not connect the prior Arhiplus app, Neon database, S3 bucket, email, social accounts, portals, or payment accounts without explicit approval and a scoped integration test.

## D-009 — Production gate
No real client data until all of the following are complete:
1. Repository is private and secrets are absent from Git history.
2. Production server and domain are approved.
3. TLS, access control, role permissions, and audit logging are tested.
4. Encrypted off-site backups and a successful restore are demonstrated.
5. Data retention, privacy notice, access/deletion process, and local AML/KYC handling are reviewed.
6. Staff training and fictional-data acceptance tests pass.
