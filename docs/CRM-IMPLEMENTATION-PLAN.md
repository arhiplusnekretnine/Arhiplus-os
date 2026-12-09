# Arhiplus OS — CRM Implementation Plan

## Stage A: Standard CRM proof-of-fit
Run `bash scripts/setup-crm-dev.sh`. It downloads the official Frappe CRM development Docker Compose and initialization files from the upstream repository, validates the Compose configuration, and starts the isolated local pilot. The official guide currently documents the development URL as http://crm.localhost:8000/crm and warns to change the default development password. Never expose this development setup publicly. See https://docs.frappe.io/crm/introduction/installation.

## Stage B: Configure roles
Create fictional accounts:
- Management
- Agent
- Marketing
- Finance
- Project bureau

Verify default-deny permissions and direct URL/API access. Do not use shared accounts.

## Stage C: Configure lead pipeline
Proposed stages:
1. New
2. Contact attempted
3. Contacted
4. Qualified
5. Requirement recorded
6. Matching properties/projects
7. Viewing / meeting requested
8. Offer / proposal
9. Negotiation / decision
10. Won
11. Lost
12. Archived

Keep agency and project-bureau pipelines separate, even if they share contacts and tasks.

## Stage D: Custom data
Use docs/CRM-FIELD-MAPPING.md and schemas/*.json as the data blueprint. Add custom fields only after confirming the current CRM version supports them and permissions can be enforced.

## Stage E: Integration
Use supported APIs/webhooks only. Start with a read-only test, then create one test task, then enable limited writes. Implement idempotency keys, logs, retries, and a kill switch.

## Stage F: Acceptance
Pass all CRM tests in docs/ACCEPTANCE-TESTS.md and role tests in docs/ROLE-MATRIX.md. Record screenshots/log evidence without real client information.
