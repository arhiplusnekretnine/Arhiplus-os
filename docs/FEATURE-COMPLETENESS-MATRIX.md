# Arhiplus OS — Feature Completeness Matrix

This is the traceability register for capabilities requested for Arhiplus. A requirement is not implemented merely because it is described or a third-party product supports it. Statuses: **Specified** = requirements documented; **Configured** = deployment files exist; **Pilot-tested** = tested with fictional data; **Production** = deployed, secured and accepted.

## 1. Company-wide workspace

| Capability | Target behaviour | Current status / gate |
|---|---|---|
| One internal entry point | Dashboard links to CRM, archive, automation, finance, bureau and management | Homepage configured as navigation only; not SSO |
| Public company website | Arhiplus brand, services, contact, property search/listings, enquiry capture | Specified; not built |
| Internal staff system | Login, role-aware navigation, notifications, assigned work | Specified; no Arhiplus UI deployed |
| Languages | Bosnian, Croatian, Serbian, English, German | Specified; translation/UI not implemented |
| Appearance | Light/dark themes, responsive desktop/tablet/mobile | Specified; UI not implemented |
| Staff directory | Employees, roles, teams, active status, permissions | Specified; role tests pending |
| Global search | Search authorized contacts, properties, projects, documents and tasks | Specified; permission-filtered index not implemented |
| Audit trail | Actor, action, timestamp, record and relevant before/after | Specified; cross-system audit not implemented |

## 2. Real-estate agency

| Capability | Required behaviour | Current status / gate |
|---|---|---|
| Leads/enquiries | Manual capture and approved email/social/web channels; source, timestamp, owner, status | Specified; CRM proof-of-fit pending |
| Contact/organization CRM | Owners, buyers, sellers, landlords, tenants, companies; duplicate suggestions | Schema + spec; CRM mapping pending |
| Lead assignment | Rules suggest agent; management can reassign | Specified; automation pending |
| Follow-up | Tasks, due dates, reminders, overdue escalation | Specified; pilot workflow pending |
| Property register | Apartments, houses, land, commercial, garages, other | Schema + spec; CRM/custom module pending |
| Property facts | Area types and measurement source, rooms, floor, utilities, access, condition, features | Schema + spec |
| Legal evidence | Owner statements separated from document-supported/verified facts | Specified; human review mandatory |
| Owner onboarding | Identity/authority checklist, mandate, exclusivity, expiry, termination, documents | Mandate schema + spec; local legal review required |
| Buyer requirements | Budget, location, type, area, rooms, features, exclusions, timing | Schema + spec |
| Matching | Exact/partial/no match with reasons and unknown criteria visible | Specified; algorithm not implemented |
| Viewings | Request, availability check, agent confirmation, feedback, next action | Schema + spec; no auto-confirmation |
| Offers/negotiations | Append-only offer and counteroffer history, terms, expiry, approvals | Schema + spec; workflow pending |
| Sale/transaction | Notary checklist, payment evidence, commission, handover and archive | Specified; workflow pending |
| Commission | Effective-dated policy; current ordinary and exclusive rate both 3% + PDV | Specified; no automatic invoicing |
| Owner reports | Inquiries, viewings, offers, feedback and campaign metrics; privacy-filtered | Specified; generator pending |
| Property portal | Public search and detail pages with approved facts/media | Specified; not built |
| Client portal | Optional controlled access to own case/documents/status | Deferred until core roles and security pass |

## 3. Project bureau

| Capability | Required behaviour | Current status / gate |
|---|---|---|
| Bureau leads | Enquiry, client, project type, source, assignment | Specified |
| Project register | Site, parcel, municipality, project type, scope, contract, responsible staff | Schema + spec |
| Project phases | Brief, survey/input, concept, main design, review, approvals, supervision, handover | Specified |
| Deliverables/revisions | Versioned drawings, documents, comments, issue date and approver | Specified; workflow pending |
| Authority submissions | Authority, submission date, reference, response, conditions, deadline | Specified |
| Collaborators | Architect, engineer, surveyor, consultants, contractor | Specified |
| Time/cost tracking | Staff hours, external costs, budget, invoice and payment status | Specified; ERP proof-of-fit required |
| Project archive | Final deliverables, approvals, correspondence and handover | Paperless evaluation pending |

## 4. Documents, compliance and records

- Preserve original uploads; link OCR text and derived files to originals.
- Classify agency, bureau, corporate, finance, HR and restricted AML/KYC records.
- Suggest type, date, correspondent, tags and related record; staff confirms every restricted classification/link.
- Track version, checksum, retention category, legal hold, export history and approved deletion.
- Prepare contract and AML/KYC checklists from approved templates; do not claim legal completeness.
- Physical signing remains human-led; upload signed scans and link them to the correct case.
- No identity documents, real client data, secrets or production documents in GitHub.

Status: taxonomy and document metadata schema specified; Paperless pilot configured; OCR, permissions, retention, backup and restore not accepted.

## 5. Media studio

- Upload originals from phone/camera and preserve originals.
- Batch rename, rotate, crop, resize, compress, watermark, create web/portal derivatives and thumbnails.
- Organize media by property/project and room/angle sequence.
- Draft descriptions, captions, alt text and short-form video scripts from approved facts.
- Video workflow: trim, join, stabilize where supported, resize for channels, add approved logo/title/subtitles and rights-cleared audio, export channel variants.
- Retouching must not conceal defects, alter room dimensions, invent views/amenities or misrepresent condition.
- Virtual staging and AI enhancement must be labelled and retain original image.
- Accurate floorplans/3D require measured plans, scans, LiDAR or dedicated capture. Ordinary photos cannot guarantee exact measurements or survey-grade 3D.
- Track source/derivative lineage, consent, usage rights, editor, processing settings and approval.

Status: workflow specified; media schema exists; processing pipeline not deployed.

## 6. Marketing and distribution

- Separate company-brand campaigns from individual property campaigns.
- Generate channel-specific drafts from one approved fact set.
- Track channel, account, asset, approver, scheduled/published time, URL, error, retry and results.
- Requested targets: OLX.ba, GoHome, Nekretnine.ba, Indomio, BH Nekretnine, Retrica (exact service to identify), Facebook, Instagram, website, email and WhatsApp.
- No scraping or prohibited automation. Each connector remains disabled until official API/feed/terms and account permissions are verified.
- Paid promotion requires explicit management approval and budget confirmation.
- Keep a manual export/publish fallback where a portal has no permitted API.

Status: publication schema and portal plan specified; no external account connected.

## 7. Communication and AI assistant

- Unified activity timeline for supported email, web enquiries, WhatsApp Business and social inboxes.
- AI may classify enquiries, extract requirements, draft replies, summarize threads, suggest tasks and match properties.
- AI shows sources, verification state, missing fields and confidence; never invents property/legal/financial facts.
- AI drafts only for legal, AML, complaints, negotiation, price, offer, payment and uncertain matters; authorized staff approves before sending.
- Chatbot identifies itself as an assistant and escalates uncertainty to staff.
- Connect only channels with approved permissions, scopes, retention and cost.

Status: AI prompt rules and workflow specs documented; no production AI connection.

## 8. Finance and management

- Track agency commission pipeline separately from bureau project fees.
- Track invoices, expenses, receivables, payments, due dates, tax/accounting references and approval.
- Commission uses policy effective on transaction date and management-approved contract terms; current policy is 3% + PDV for ordinary and exclusive brokerage.
- Agency dashboards: leads, source conversion, active mandates, listings, listing age, viewings, offers, sales, commission pipeline and overdue work.
- Bureau dashboards: project stage, deadlines, deliverables, hours, budget/cost, consultants, invoices, payment status and risks.
- Bank reconciliation and statutory accounting require a selected accounting system and local accountant review.
- Owner reports exclude buyer identities and internal notes.

Status: reports specified; accounting product and local tax setup not selected.

## 9. Security and administration

- No public self-registration. Management provisions accounts and roles.
- Individual accounts, MFA, least privilege, default deny, separate admin and daily-use accounts.
- Separate agency and bureau permissions; restrict AML/KYC, identity, HR and finance records.
- Log permission changes, exports and restricted-document access where supported.
- Encrypted off-host backup, restore tests, patching, monitoring, incident response and offboarding.
- Client access remains optional and disabled until isolation tests pass.

Status: target policies documented; permission tests and production controls pending.

## 10. Release gate

A module is complete only when it is implemented in a selected product or Arhiplus extension, fictional-data tests pass, role/API permissions pass, failures/retries/duplicates/manual overrides are tested, backup/restore is tested, and a business owner accepts it.

Specifications, configuration, pilot testing and production readiness are separate states.
