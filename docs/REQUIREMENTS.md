# Arhiplus OS — Business Requirements

## Purpose
Create one controlled workspace for Arhiplus d.o.o. Mostar by integrating mature existing tools and adding only the workflows and connections specific to the company.

## Business areas
- Real-estate agency: leads, clients, property intake, listings, buyer requirements, viewings, offers, negotiations, sales, commissions, owner reporting, and deadlines.
- Project bureau: clients, projects, contracts, design phases, deliverables, supervision, consultants, costs, approvals, and deadlines.
- Shared capabilities: contacts, document archive, tasks, communication history, staff, reporting, permissions, and management dashboard.

## Required workflows
1. Capture enquiries from supported channels, identify duplicates, record source, assign a responsible person, and create a follow-up task.
2. Prepare contract and AML/KYC checklists and templates; staff arrange physical signatures and upload scans.
3. Register properties and projects with structured facts, source documents, media, and verification dates.
4. OCR and classify uploaded documents; suggest links to clients, properties, or cases for human confirmation.
5. Draft listing copy and marketing content only from verified property information.
6. Publish or schedule content only through official APIs or permitted integrations; require approval before paid campaigns.
7. Match buyer requirements to active listings and label exact versus partial matches.
8. Centralize supported communications; escalate legal, financial, negotiation, and uncertain questions to staff.
9. Record viewing requests; staff must confirm, decline, or suggest another time.
10. Track offers, counteroffers, negotiations, notary preparation, handover, commission, and archive completion.
11. Produce owner reports with privacy controls and staff approval where appropriate.
12. Track bureau project phases, submissions, reviews, costs, consultants, and approvals.

## Roles
Management, agents, marketing, finance, and project-bureau staff. No public self-registration. Client access is optional and deferred.

## AI and approval rules
- Distinguish verified facts, suggestions, assumptions, and missing information.
- Never invent client, property, legal, or financial facts.
- Human approval is required for contracts, legal statements, paid advertising, sensitive reports, appointment confirmations, price changes, offers, negotiations, signatures, and financial commitments.
- AI must identify itself when communicating as an assistant.
- AI must never sign documents, spend money, or make binding commitments.

## Security and operations
- Role-based access and audit history.
- Protect personal data and confidential documents.
- Backups and tested restore procedures.
- Keep credentials and production data out of source control.
- Test with fictional data before production rollout.

## Constraints
- Prefer free/open-source software with clear licensing and sustainable self-hosting options.
- Avoid rebuilding standard CRM, document archive, OCR, PDF, or automation features without a demonstrated need.
- Do not assume any property portal or social platform offers an available API; verify each integration before committing to it.
- Existing Arhiplus applications, databases, and storage are out of scope until explicitly approved.
