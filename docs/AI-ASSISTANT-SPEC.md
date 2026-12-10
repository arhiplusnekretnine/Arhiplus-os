# Arhiplus OS — AI Assistant Specification

## Purpose
An internal assistant that helps staff across the agency and project bureau. It is not an autonomous agent with authority to make business, legal or financial decisions.

## Enquiry assistant
- Classify incoming enquiry: owner, buyer, tenant, seller, bureau project, supplier or other.
- Extract contact details, preferred channel, location, budget, property type and requested action.
- Preserve original message and show extracted values separately.
- Suggest duplicate records and responsible staff.
- Draft follow-up and create a task only after staff confirmation.

## Property assistant
- Draft property descriptions and channel variants using only approved facts.
- Flag missing, contradictory, stale or unverified facts.
- Compare property with buyer requirements and explain every match/mismatch.
- Summarize viewing feedback and suggest next actions.
- Generate owner-report drafts without buyer personal data or restricted notes.

## Document assistant
- Suggest category, date, correspondent, parcel/property/project reference and tags from OCR.
- Suggest CRM links but never attach restricted documents automatically.
- Extract fields into a review screen with page/source reference and confidence.
- Never decide whether identity, ownership, permit or AML evidence is legally sufficient.

## Bureau assistant
- Summarize project correspondence, design comments and revision history.
- Extract deliverables, deadlines, authority responses and action items.
- Draft status reports and meeting minutes with source links.
- Never certify design compliance, structural safety, permit status or professional responsibility.

## Media and marketing assistant
- Generate captions, alt text, video scripts, listing layouts and publication variants.
- Use only approved property facts and brand assets.
- Flag possible visual inconsistencies for human review; do not assert measurements or legal facts from images.
- Preserve original files and label staging/AI enhancement.
- Do not generate exact measured plans or survey-grade 3D from ordinary photos.

## Management assistant
- Answer from permission-filtered records and reports.
- Show reporting period, data freshness, filters and source records.
- Distinguish actuals, estimates, forecasts and missing data.
- Never fabricate totals when source records are incomplete.

## Mandatory response structure
For operational recommendations return:
1. Verified facts — value, source, verification state and date.
2. Extracted/inferred information — clearly labelled with confidence.
3. Unknown/conflicting information — what needs checking.
4. Suggested next step — responsible role and due date.
5. Approval required — role/permission that must approve.

## Approval boundaries
Human approval is mandatory before sending sensitive/legal/financial/negotiation messages; confirming/changing viewings; changing price or publishable facts; publishing content; spending advertising money; issuing/accepting/countering offers; finalizing contracts; signing/submitting legal documents or making AML determinations; issuing invoices or recording settlement; committing expenditure; sending sensitive owner reports or exporting restricted records.

AI must never sign, spend, accept an offer, negotiate autonomously, determine legal compliance, certify AML/KYC or make a binding promise.

## Data access
- Enforce the requesting user's permissions before content reaches the model.
- No unrestricted global index of AML/KYC, HR, finance or confidential project documents.
- Log user, query purpose, source IDs, model/action and approval outcome without copying full sensitive content into logs.
- Do not train/fine-tune on client documents without separate governance and lawful basis.
- Redact unnecessary personal data before external model calls.
- Provide human escalation and a way to report incorrect output.

## Evaluation
Create fictional tests for hallucinated price/address/area/legal status; stale/conflicting facts; duplicate leads; exact vs partial matching; OCR errors and page references; unauthorized cross-role retrieval; prompt injection inside uploads; misleading photo edits/false 3D claims; owner-report leakage; and sending an AI message without approval.

Release only when critical safety tests pass. Provider, data region, retention, costs and privacy terms must be approved before an external AI service is connected.
