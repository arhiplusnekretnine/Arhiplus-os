# Arhiplus OS — Unified Workspace and Data Flow

## Goal
One internal entry point for Arhiplus d.o.o. Mostar, while each mature application remains responsible for the records it handles best. The dashboard is navigation, not a security boundary. Shared identity/SSO and cross-system search are future integration work and must be tested, not assumed.

## Application responsibilities

| Area | Candidate system of record | Arhiplus-specific responsibility |
|---|---|---|
| Enquiries, contacts, sales activities | Frappe CRM proof-of-fit | Field mapping, lead sources, property/buyer workflows |
| Property facts and mandates | CRM plus approved Arhiplus extension if needed | Verified-fact register, mandate lifecycle, matching |
| Project bureau | Evaluate ERPNext Projects or another maintained open-source project/finance system | Bureau phases, deliverables, approvals and costs |
| Accounting | ERPNext only after local accounting/tax proof-of-fit; otherwise accountant's system | Commission and project-fee reporting, approval rules |
| Original files and OCR | Paperless-ngx pilot | Taxonomy, record links, restricted classes, retention |
| Workflow automation | Activepieces Community pilot | Approved triggers, idempotency, retries, kill switch |
| Internal launch page | Homepage | Links and service health only |
| Media processing | Evaluate local FFmpeg/ImageMagick and open-source tools | Original/derivative lineage, approved branding and review |
| Public web | Not selected | Company pages, public property catalogue and enquiry capture |
| AI | Not selected | Retrieval only from permission-filtered, verified data; draft/review workflow |

## Identity and authorization
- Management creates every staff account; no public registration.
- Every person has an individual account; shared accounts are prohibited.
- Roles: management, agent, marketing, finance, bureau staff, system administrator.
- Permissions are enforced in source applications and verified at API level. Hiding a dashboard link is not authorization.
- System administrators receive technical access only; it does not automatically grant business approval.
- AML/KYC, identity, HR, finance and bureau records have separate restricted scopes.
- No SSO claim until an identity provider and every application integration are tested.

## Cross-system record identity
The integration layer must maintain stable identifiers:
- arhiplus_person_id
- arhiplus_property_id
- arhiplus_mandate_id
- arhiplus_agency_case_id
- arhiplus_bureau_project_id
- arhiplus_document_id
- arhiplus_task_id
- source_system, source_record_id, created_at, updated_at

Do not use names, phone numbers or addresses as unique identifiers. Keep source-system IDs and mapping history.

## Event and synchronization contract
Every event carries a unique event_id, event_type and schema version, source system and record ID, UTC timestamp and actor/service identity, correlation ID and idempotency key, minimal payload, retry count and processing state.

Rules:
1. Prefer one-way ownership and explicit commands over uncontrolled bidirectional synchronization.
2. Idempotency keys prevent duplicate tasks, messages, documents and publication attempts.
3. Failed events go to a visible failure queue with safe retry and manual replay.
4. Preserve source timestamps and audit provenance.
5. Never sync restricted AML/KYC file contents into CRM or automation logs.
6. Every connector has a disable switch and documented rollback.
7. Check human approval at execution time, not only when a draft is created.

## Example enquiry flow
Website/email/approved channel → validate contact preferences → suggest duplicates → create CRM lead → assign agent → create follow-up task → notify staff. Preserve original inbound message. Staff confirms extracted details.

## Example document flow
Staff upload → Paperless original and OCR → suggested classification and related record → staff confirms type/link → CRM stores archive reference only → Paperless permissions remain authoritative.

## Example property publication flow
Agent updates facts → each fact has source and verification state → agent approves publishable snapshot → generate channel drafts → authorized person approves → connector checks current approval and portal permission → publish → store response URL/status/error. Paid promotion is a separate approval.

## Example media flow
Phone upload → preserve original → validate type/size → checksum and metadata → create derivatives → staff review → approve derivative and rights → publish. Never overwrite original.

## Integration register required fields
Owner, purpose, official API/feed, account type, OAuth scopes, data categories, fees, rate limits, retention, deletion, retries, idempotency, logs, approvals, test evidence and rollback.

## Non-goals until separately approved
No connection to the old Arhiplus app, Neon database or S3 bucket. No production email, WhatsApp, Meta, portal or payment connection. No VPS purchase, domain changes or paid services. No client data or actual documents in GitHub.
