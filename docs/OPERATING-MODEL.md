# Arhiplus OS — Operating Model

## Workspaces
1. **Real estate:** enquiries, owners, buyers, properties, mandates, viewings, offers, transactions, handover.
2. **Project bureau:** clients, projects, contracts, design stages, submissions, supervision, consultants, costs.
3. **Shared:** organizations/people, staff, tasks, documents, communication history, reminders, management reporting.

The two business lines share people and common services but keep their own pipelines, permissions, financial classifications, and reporting.

## Core records and ownership
| Record | System of record (initial) | Notes |
|---|---|---|
| Lead, contact, organization | Frappe CRM | Define stable internal ID before cross-app sync |
| Property / mandate | CRM proof-of-fit or Arhiplus extension | Structured fields and source/verification date required |
| Buyer requirement | CRM proof-of-fit or Arhiplus extension | Exact vs partial matching must be explainable |
| Viewing / offer / transaction | CRM proof-of-fit or Arhiplus extension | Human decision history retained |
| Original documents and OCR | Paperless-ngx | CRM stores reference/link, not duplicate binary |
| Project-bureau project | To be selected after workflow mapping | Do not force agency pipeline onto bureau work |
| Automation run | Activepieces | Logs and retry state; not the authoritative business record |

## Property facts
Every important property fact should store:
- Value and unit.
- Source (owner statement, land-registry/cadastre document, measurement, inspection, other).
- Date checked.
- Person who entered or verified it.
- Status: unverified, owner-stated, document-supported, independently checked, disputed, outdated.
- Notes and attached evidence.

Marketing text may use only facts approved for publication.

## Commission policy configuration
Current agency policy supplied by Arhiplus: ordinary and exclusive brokerage are both 3% + VAT (PDV). Store this as a configurable policy with effective date and approval record. Do not implement proposed future rates until management formally decides them.

## Human workflow boundaries
- New enquiry: AI may extract and suggest; staff confirms.
- Document intake: OCR/classifier suggests; staff confirms links and document type.
- Property listing: AI drafts; responsible agent verifies and approves.
- Buyer matching: system labels match reasons; agent decides what to send.
- Viewing: client requests; agent confirms manually.
- Offer/negotiation: record events; agent/management decides.
- Contracts and AML/KYC: prepare checklists and drafts only; authorized staff and qualified professionals verify.
- Owner report: generate draft; responsible agent approves sensitive content.
- Publishing and paid campaigns: human approval before external publication/spend.

## Daily operating rhythm (to configure later)
- Morning: overdue follow-ups, new leads, today's confirmed viewings, contract deadlines.
- During day: capture every enquiry and communication against the relevant record.
- End of day: unresolved enquiries, unassigned tasks, pending approvals, missing property documents.
- Weekly: owner updates, listing performance, pipeline review, project-bureau deadline/cost review.
