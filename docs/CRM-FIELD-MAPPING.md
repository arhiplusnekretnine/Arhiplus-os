# Frappe CRM — Arhiplus Field Mapping

This is the configuration blueprint for the CRM proof-of-fit. Exact custom-field creation and permission behavior must be verified against the installed Frappe CRM release before applying to production.

## Standard CRM records
Use native Lead, Deal, Contact, Organization/Company, Note, Task, and communication/activity capabilities where available. Avoid creating duplicate custom records when the standard record already fits.

## Lead fields
| Field | Type | Notes |
|---|---|---|
| Enquiry source | Select | Website, phone, office, referral, Facebook, Instagram, WhatsApp, portal, other |
| Business line | Select | Real estate, project bureau |
| Enquiry intent | Select | Buy, sell, rent, lease, valuation, project/design, supervision, other |
| Assigned agent | User | Required after qualification |
| Next action | Text | Clear next step |
| Follow-up due | Date/time | Required for open qualified leads |
| Consent/contact preference | Text/select | Record lawful basis and channel preference as advised locally |
| Duplicate review | Select | Not checked, clear, possible duplicate, merged by authorized staff |

## Contact fields
- Contact type: buyer, seller/owner, tenant, landlord, bureau client, supplier, consultant, other.
- Preferred channel and language.
- Privacy/consent notes and date where relevant.
- Related organizations and cases.
- Restricted identity/AML data must not be stored in ordinary notes or broadly visible custom fields.

## Deal / case fields
- Business line.
- Related property or bureau project reference.
- Responsible agent/project lead.
- Stage, probability (optional), target date.
- Mandate type and validity dates (agency only).
- Offer/negotiation events should be append-only or have an auditable history.
- Closed reason and closure date.

## Tasks
Every follow-up task should have an owner, due date, priority, related lead/deal/project, status, and completion note.

## Permission tests
Create distinct test accounts for management, agent, marketing, finance, and bureau staff. Test both UI and direct record URLs/API access. Do not assume hidden menu items equal denied access.

## Acceptance
- Duplicate phone/email flagged.
- New enquiry assigned and follow-up task created.
- User sees only authorized records.
- Activity history retained after conversion.
- Export/backup and restore verified.
