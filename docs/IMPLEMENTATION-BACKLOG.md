# Arhiplus OS — Implementation Backlog and Exit Gates

This backlog turns requirements into buildable work. Documentation is not working software.

## P0 — Protect and establish the pilot
- [ ] Owner changes GitHub repository visibility to Private.
- [ ] Review repository history/files for secrets before connecting accounts.
- [ ] Confirm WSL2, Docker Desktop, disk space and workstation backup.
- [ ] Generate local secrets; never commit .env files.
- [ ] Run Homepage, Paperless and Activepieces pilot; run Frappe CRM separately.
- [ ] Confirm services bind only to localhost and internal databases are not published.
- [ ] Change bootstrap/default passwords; create named test users.
- [ ] Verify backup and restore before importing sensitive data.

Exit: pilot services start, health checks pass, fictional data only, no default credentials.

## P1 — CRM proof of fit
- [ ] Create management, agent, marketing, finance and bureau test users.
- [ ] Configure enquiry sources and lead lifecycle.
- [ ] Map person/organization, owner/buyer roles, duplicate suggestions and activity history.
- [ ] Add follow-up tasks, reminders and overdue views.
- [ ] Validate assigned-agent access and management oversight.
- [ ] Test import/export, API access, backup and restore.

Exit: fictional enquiry → qualification → assigned follow-up works with role isolation.

## P2 — Agency records and transactions
- [ ] Implement property intake and verified-fact fields.
- [ ] Implement owner onboarding, brokerage mandate, document checklist and expiry reminders.
- [ ] Implement buyer requirements and explainable exact/partial matching.
- [ ] Implement viewing request and human confirmation.
- [ ] Implement append-only offers/counteroffers and approval states.
- [ ] Implement transaction, notary coordination, handover and archive checklist.
- [ ] Implement effective-dated commission policy (current ordinary and exclusive both 3% + PDV).
- [ ] Build owner-report draft and privacy filter.

Exit: fictional owner-to-sale and buyer-to-viewing journeys pass.

## P3 — Project bureau
- [ ] Decide ERPNext/project module proof-of-fit after local install.
- [ ] Implement project enquiry, scope, offer and contract metadata.
- [ ] Implement phases, assignments, deadlines, deliverables and revision history.
- [ ] Implement authority submissions and decision tracking.
- [ ] Implement consultant, hour, cost, invoice and payment references.
- [ ] Implement project handover and archive.

Exit: fictional bureau project reaches archive with revision and approval history.

## P4 — Documents and media
- [ ] Deploy Paperless and test B/H/S Latin OCR using non-personal samples.
- [ ] Configure document classes, permissions, retention and export.
- [ ] Confirm staff review of every suggested CRM link.
- [ ] Implement original/derivative media lineage.
- [ ] Add photo batch processing and web/portal variants.
- [ ] Add video trim/resize/subtitle/export presets and rights tracking.
- [ ] Test staging/AI-edit labels and original preservation.
- [ ] Evaluate measured floorplan/3D workflow only with capture requirements and cost approval.

Exit: searchable archive and approved media pack work with fictional records.

## P5 — Communications, AI and marketing
- [ ] Choose mailbox/provider and test approved inbound/outbound integration.
- [ ] Assess WhatsApp Business eligibility, provider and fees.
- [ ] Assess Facebook/Instagram permissions, ownership and app review.
- [ ] Verify OLX.ba, GoHome, Nekretnine.ba, Indomio, BH Nekretnine and exact Retrica integration individually.
- [ ] Implement AI retrieval with role filtering and source citations.
- [ ] Add approval inbox for AI drafts, publications and sensitive actions.
- [ ] Implement website enquiry capture and public listing catalogue.
- [ ] Implement multilingual UI and dark/light theme.
- [ ] Add chatbot after verified knowledge base and escalation route.
- [ ] Add publication analytics; paid ads remain human-approved.

Exit: each enabled channel passes end-to-end test and can be disabled/rolled back.

## P6 — Finance, reports and management
- [ ] Select finance/accounting system after Bosnia and Herzegovina accounting/tax proof-of-fit.
- [ ] Implement commission and project-fee pipeline reporting.
- [ ] Implement invoice, expense, receivable and payment status workflow.
- [ ] Implement management dashboards and overdue/risk alerts.
- [ ] Validate reports against source records and accountant review.

Exit: report totals reconcile to source records and access is role-limited.

## P7 — Production readiness
- [ ] Approve domain, VPS provider, budget and data region.
- [ ] Deploy pinned production images to secured Linux host.
- [ ] Configure TLS, VPN/identity, firewall, MFA and monitoring.
- [ ] Configure encrypted off-host backup; demonstrate restore.
- [ ] Complete local privacy, retention, AML/KYC and contract review.
- [ ] Train staff; sign acceptance and incident/recovery procedures.
- [ ] Only then load a controlled set of real data.

Exit: production gate in GO-LIVE-CHECKLIST.md is signed off.

## Explicit non-goals without approval
No paid subscriptions, hosting, domain/DNS changes, paid APIs, external AI account, email/social/portal credentials, payment account, or connection to old Arhiplus systems.
