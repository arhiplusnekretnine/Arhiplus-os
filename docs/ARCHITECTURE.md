# Arhiplus OS — Initial Architecture

## Direction
Use a modular, integration-first architecture. A lightweight central home page should provide one entry point to the selected systems; it should not duplicate their core functionality.

## Candidate building blocks (evaluation required)
- CRM: evaluate Frappe CRM as the primary customer and sales workflow system.
- Document management: evaluate Paperless-ngx for searchable document storage and OCR.
- Automation: evaluate Activepieces Community for event-driven workflows.
- PDF utilities: evaluate Stirling-PDF when document operations are needed.
- Social publishing and messaging: evaluate Postiz and Chatwoot only after confirming channel support, API access, licensing, and hosting requirements.

These are candidates, not final selections. Confirm current releases, licensing, security posture, resource requirements, and integration capability before deployment.

## Deployment principles
- Prefer Docker-based deployment on a supported Linux host; compare local Windows/WSL2 development with production hosting before choosing.
- Separate development, test, and production environments.
- Use documented backups for databases, files, and configuration.
- Keep secrets in environment variables or a secret manager, never in Git.
- Integrate systems through documented APIs and webhooks where available.

## Data boundaries
- Shared entities: people/organizations, staff, tasks, documents, and audit events.
- Real-estate domain: properties, mandates, buyer requirements, viewings, offers, transactions, and owner reports.
- Project-bureau domain: projects, phases, deliverables, consultants, reviews, and project costs.
- Define the system of record for each entity before implementing synchronization.

## Decisions still open
- Hosting location and budget.
- Primary CRM choice after hands-on evaluation.
- Identity and single-sign-on approach.
- Document storage location and retention policy.
- Exact integration scope for portals, email, WhatsApp, and social channels.
- Applicable privacy, AML/KYC, and retention requirements reviewed with qualified local advisers.
