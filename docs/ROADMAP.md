# Arhiplus OS — Delivery Roadmap

This roadmap defines deliverables and exit criteria. A phase is not complete merely because a container starts.

## Phase 0 — Foundation
- [x] Business requirements captured.
- [x] Initial modular architecture documented.
- [x] Local-first pilot chosen; production hosting deferred.
- [x] Security and approval boundaries defined.
- [ ] Change GitHub repository to Private before any confidential material is introduced.
- [ ] Confirm the Windows PC has WSL2 and Docker Desktop available.
- [x] Add a loopback-only Homepage dashboard configuration to the repository.
- [x] Add a helper to download and start the official Frappe CRM local development stack.
- [x] Add GitHub Actions validation for JSON schemas, YAML, shell syntax and Docker Compose configuration.
- [x] Add Paperless-ngx and Activepieces local Docker Compose configurations with private environment templates.
- [x] Add local secret generation, start, status and stop scripts.
- [x] Define property, buyer, viewing, offer, handover and bureau-project schemas plus workflow and role specifications.
- [x] Add complete feature matrix, AI assistant specification, unified data-flow design and implementation backlog.
- [ ] Validate Compose files and run all modules on the Windows workstation.
- [ ] Start the dashboard on the Windows PC and confirm it loads.

**Exit:** clean private repository, documented decisions, and repeatable local environment.

## Phase 1 — CRM proof of fit
- [ ] Install Frappe CRM in an isolated test environment.
- [ ] Create fictional users/roles: management, agent, marketing, finance, bureau.
- [ ] Configure lead sources, assignment, pipeline stages, follow-up tasks, and notes.
- [ ] Test duplicate handling and permissions.
- [ ] Test backup and restore.
- [ ] Decide whether standard CRM is sufficient or an Arhiplus-specific extension is needed.

**Exit:** a complete fictional enquiry-to-client workflow with no permission leakage.

## Phase 2 — Document management
- [x] Add an isolated Paperless-ngx PostgreSQL/Valkey Docker Compose pilot (localhost-only).
- [ ] Deploy Paperless-ngx separately on the workstation.
- [ ] Test OCR using synthetic/sample documents with no real personal data.
- [ ] Evaluate Bosnian/Croatian/Serbian Latin recognition.
- [ ] Define document types, tags, retention, naming, and access rules.
- [ ] Test linking suggestions and mandatory human confirmation.
- [ ] Test archive export, backup, and restore.

**Exit:** staff can retrieve a document by full text and metadata; original files remain preserved.

## Phase 3 — Automation
- [x] Add an isolated Activepieces Community Docker Compose pilot with PostgreSQL and Redis (localhost-only).
- [ ] Deploy Activepieces Community on the workstation.
- [ ] Connect only test accounts and test endpoints.
- [ ] Implement lead-to-follow-up automation with duplicate prevention.
- [ ] Add failure queue, retry policy, logging, and a global kill switch.
- [ ] Confirm each action uses an officially supported API and approved credentials.

**Exit:** reliable, observable, reversible automation; no unsupervised external commitments.

## Phase 4 — Arhiplus-specific workflows
- [x] Define property, buyer requirement, viewing, offer, handover and bureau-project JSON schemas.
- [x] Specify agency and bureau workflows, roles, document taxonomy, AI controls and report templates.
- [ ] Implement property intake and verified-facts register in the selected CRM/custom module.
- [ ] Buyer requirement capture and exact/partial matching.
- [ ] Viewing request and manual confirmation workflow.
- [ ] Offers, counteroffers, and negotiation history.
- [ ] Owner reporting with privacy filtering and approval.
- [ ] Sale, handover, commission, and archive checklist.
- [ ] Project-bureau projects, phases, deliverables, costs, and deadlines.

**Exit:** all workflows pass scripted tests using fictional data.

## Phase 5 — Communication and publishing
- [ ] Assess official email integration.
- [ ] Assess WhatsApp Business Platform eligibility, costs, and approved provider.
- [ ] Assess Facebook/Instagram permissions and API access.
- [ ] Verify each property portal's official API or permitted publishing method individually.
- [ ] Add Chatwoot/Postiz only if a verified use case justifies them.
- [ ] Paid campaigns require explicit human approval.

**Exit:** each enabled channel has a documented owner, permission, cost, rate limits, and failure handling.

## Phase 6 — Public web, media and AI
- [ ] Build public company site and approved property catalogue.
- [ ] Build internal Arhiplus workspace UI and role-aware navigation.
- [ ] Implement multilingual interface and light/dark themes.
- [ ] Implement original/derivative media pipeline and video presets.
- [ ] Implement permission-filtered AI assistant with citations and approval inbox.
- [ ] Add chatbot only after verified knowledge base and escalation route.

**Exit:** all outputs use approved facts; AI and media tests pass; no unsupported claims.

## Phase 7 — Finance and management
- [ ] Select finance/accounting system after Bosnia and Herzegovina accounting/tax proof-of-fit.
- [ ] Implement commission and project-fee pipeline reporting.
- [ ] Implement invoice, expense, receivable and payment status workflow.
- [ ] Implement management dashboards and overdue/risk alerts.
- [ ] Validate reports against source records and accountant review.

**Exit:** report totals reconcile to source records and access is role-limited.

## Phase 8 — Production
- [ ] Approve Linux VPS, budget, domain, and data region.
- [ ] Deploy production images with pinned versions.
- [ ] Configure TLS, VPN/SSO, firewall, monitoring, and least privilege.
- [ ] Configure encrypted off-host backups and test restore.
- [ ] Complete privacy, retention, and local legal/AML review.
- [ ] Make repository private and audit its history for secrets.
- [ ] Train staff and run a controlled pilot with a small approved dataset.

**Exit:** signed operational acceptance checklist and documented recovery procedure.

## Deferred / not promised
- Automatic publication to any portal without a supported, permitted integration.
- Automatic legal conclusions or AML determinations.
- Automatic signing, viewing confirmations, price changes, negotiations, or spending.
- Exact 3D models, measurements, or floorplans generated from ordinary photos alone.
