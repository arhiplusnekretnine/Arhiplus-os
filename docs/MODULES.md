# Arhiplus OS — Functional Module Specifications

This document defines the target business modules. It does not claim that every workflow is already implemented in the selected third-party applications.

## 1. Real-estate CRM
**Records:** enquiry, person, organization, owner, buyer, property, brokerage mandate, buyer requirement, viewing, offer, negotiation event, transaction, handover, commission.

**Enquiry lifecycle:** New → Contacted → Qualified → Requirement captured → Property matching → Viewing requested → Viewing completed → Offer / Follow-up → Won / Lost / Archived.

Every enquiry stores source, received time, assigned agent, contact consent/preferences where applicable, next action, due date, and full activity history. Detect duplicates by normalized phone/email; never silently merge records.

## 2. Property register
Required groups:
- Identity: internal ID, listing reference, address/locality, municipality, cadastral municipality and parcel references where supplied.
- Type/use: apartment, house, land, business premises, garage, other.
- Areas: area value, unit, measurement method, source and date; distinguish net, gross, land and usable area.
- Features: rooms, floor, lift, heating, utilities, parking, orientation, condition, construction year, access.
- Legal: owner-stated ownership, land-registry/cadastre references, encumbrances, permits, use status, supporting documents. Never infer legal status from an owner statement.
- Commercial: asking price, currency, price history, commission policy reference, mandate dates and publication approval.
- Media: original photos/videos, edited derivatives, captions, consent and publication status.

Each material fact stores source, verifier, date, status (unverified / owner-stated / document-supported / independently checked / disputed / outdated). Listing copy may use only approved facts.

## 3. Buyer requirements and matching
Store location hierarchy, budget min/max, currency, property type, min/max area, rooms, must-have features, excluded features, financing readiness (only if voluntarily supplied), timing and contact preference.

Matching output must explain:
- Exact match: all mandatory filters satisfied.
- Partial match: identifies every unmet or unknown criterion.
- Not a match: fails at least one mandatory criterion.

Never hide a mismatch or claim that a property meets a requirement without structured evidence. Agent approves every recommendation sent.

## 4. Viewings
Client requests preferred date/time. Agent confirms, declines, or proposes alternatives. Store request, confirmed time, attendees, property, agent, outcome, feedback, objections, next action. No automatic confirmation.

## 5. Offers and negotiations
Append-only event history: offer/counteroffer amount, currency, date/time, party, conditions, expiry, status, author, approval and supporting documents. Restrict visibility by role. No automated acceptance, counteroffer, or binding message.

## 6. Sale, handover and commission
Checklist includes accepted offer, identity/document checklist, notary coordination, payment evidence, commission invoice/status, keys, meter readings, condition/photos, handover record, signatures, final documents, archive completion and follow-up reminders. Commission percentage is configurable and effective-dated; current management policy is 3% + PDV for ordinary and exclusive brokerage until formally changed.

## 7. Project bureau
Separate pipeline: Lead → Offer → Contract → Survey/inputs → Concept → Main design → Reviews/revisions → Approvals/submissions → Supervision/implementation → Handover → Archive.

Project record: client, site/location, parcel, project type, contract, scope, responsible architect/engineer, collaborators, deliverables, revision history, authorities/approvals, milestones, hours/costs, invoices/payment status, risks and correspondence. Keep project-bureau access and financial reporting separate from agency records where appropriate.

## 8. Document archive
Paperless-ngx stores originals and OCR. Document taxonomy proposal:
- Agency: brokerage agreement, owner authorization, property evidence, buyer requirement, viewing record, offer, sale/notary pack, handover, invoice.
- AML/KYC: identity evidence, beneficial owner evidence, risk assessment, source-of-funds evidence, internal review and reporting record.
- Bureau: project contract, design brief, survey/geodetic input, architectural/engineering drawings, revision, approval, supervision report, consultant deliverable, invoice, handover.
- Corporate: licenses, policies, staff, suppliers, insurance, tax/accounting records.

Do not treat this taxonomy as a legally complete AML checklist. Local obligations, access rules, and retention periods require qualified review.

## 9. Tasks and calendar
Every task has title, responsible person, related record, priority, due date, status, reminder, creator, completion note. Escalate overdue tasks; do not automatically send sensitive client communications.

## 10. Communications
One timeline per person/case with channel, direction, timestamp, sender, recipients, subject, body/summary, attachments, consent/preferences, delivery status and source. Only supported/approved channels are connected. AI may draft and answer verified basic facts; legal, financial, negotiation, complaint, and uncertain messages go to a human.

## 11. Marketing and publishing
Separate company-brand marketing from property marketing. Content is generated from verified and approved facts. Track asset rights/consent, channel, publication status, scheduled time, campaign budget, approver and results. Paid campaigns always require explicit approval.

## 12. Management reporting
Agency: leads by source, conversion, active mandates, listing age, inquiries, viewings, offers, sales, commission pipeline and overdue tasks.
Bureau: projects by stage, deadlines, deliverables, hours/costs, invoices and risk.
Owner reports must hide buyer identities and sensitive internal notes; responsible agent approves before sending.

## 13. Roles
- Management: global administration, approvals, financial and performance reports.
- Agent: assigned agency records, viewings, offers and owner updates.
- Marketing: approved listing/company assets and publishing.
- Finance: invoices, commission/payment status, restricted financial records.
- Bureau staff: assigned bureau projects and deliverables.
- System administrator: technical configuration; no routine business approval by virtue of admin access.

No public registration. Client portal deferred.

## 14. AI boundaries
AI can extract, summarize, classify, draft, match and recommend. It must label facts, inferences, missing information, source and verification date. Human approval remains mandatory for contracts/legal statements, AML determinations, paid ads, sensitive owner reports, viewings, prices, offers, negotiations, signatures and financial commitments.


## 15. Additional structured records
The following JSON Schemas define integration-ready metadata contracts:
- Contact and organization: `schemas/contact.schema.json`.
- Brokerage mandate: `schemas/brokerage-mandate.schema.json`.
- Contract register metadata: `schemas/contract.schema.json`.
- Task and reminder: `schemas/task.schema.json`.
- Photo/video/media asset lineage: `schemas/media-asset.schema.json`.
- Marketing publication and approval: `schemas/publication.schema.json`.
- Document archive metadata: `schemas/document-record.schema.json`.

These are data contracts, not a deployed database or user interface. The archive binary remains in the document system; restricted identity/AML content must not be copied into ordinary CRM fields.

## 16. Media production and distribution
Original media is immutable. Derivatives reference their source and carry rights, edit, and publication states. Photo/video editing must not misrepresent property condition or dimensions. AI staging and inferred 3D are illustrative unless verified against measured plans. See [media workflow](MEDIA-WORKFLOW.md).

One approved fact set feeds channel-specific publication drafts. Every channel remains disabled until its official integration method and terms are confirmed. See [portal publishing plan](PORTAL-PUBLISHING-PLAN.md).
