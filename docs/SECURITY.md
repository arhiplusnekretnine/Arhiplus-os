# Arhiplus OS — Security Baseline

## Data classification
- **Public:** approved public listings and company marketing.
- **Internal:** staff procedures, non-sensitive operational notes.
- **Confidential:** client contact details, owner instructions, offers, contracts, project documents.
- **Restricted:** identity documents, AML/KYC records, bank/payment evidence, credentials, access tokens.

Do not put Confidential or Restricted data in this Git repository, issues, pull requests, screenshots, or test fixtures.

## Access
- No public self-registration.
- Individual staff accounts; no shared daily-use accounts.
- Least-privilege role permissions and periodic access review.
- MFA wherever supported.
- Separate administrator account from ordinary work account.
- Revoke access promptly when staff leave or change duties.
- Client portal is deferred.

## Network
- Pilot services bind to localhost or trusted LAN only.
- Never expose Docker admin ports, databases, Redis, internal dashboards, or document stores directly to the internet.
- Production access through VPN or an authenticated reverse proxy with TLS.
- Firewall deny-by-default; expose only required ports.
- Homepage is navigation only and is not an access-control layer.

## Secrets
- Never commit .env files, API tokens, passwords, private keys, signing certificates, or database URLs.
- Keep a .env.example with dummy placeholders only.
- Use unique generated secrets per environment.
- Rotate credentials after suspected exposure.
- Do not paste credentials into chat or issue trackers.

## Documents
- Preserve original uploaded files.
- OCR text is an index/derivative and may contain errors.
- AI classification and entity matching are suggestions until a staff member confirms them.
- Restrict identity and AML/KYC documents to specifically authorized roles.
- Log access, changes, exports, and deletion where the product supports it.
- Define retention and lawful deletion rules with qualified local advice before production.

## AI controls
- Separate verified facts, suggestions, assumptions, and missing data.
- Show source and verification date when available.
- Do not invent property characteristics, legal status, ownership, encumbrances, or client information.
- Human approval before contracts, legal statements, paid ads, sensitive owner reports, appointment confirmations, prices, offers, negotiations, signatures, and financial commitments.
- AI must identify itself when communicating as an assistant.
- Never allow AI to sign, spend, or make binding commitments.

## Backups and recovery
- Back up databases, document files, application configuration, and encryption material separately.
- Encrypt backups and store at least one copy off the production host.
- Set a recovery point objective (RPO) and recovery time objective (RTO) before launch.
- Perform and record restore tests; an untested backup is not accepted as a recovery plan.
- Keep a documented incident and credential-rotation procedure.

## Before real data
1. Repository private; scan current and historical Git content for secrets.
2. Production host hardened and patched.
3. TLS and access controls verified from an external network.
4. Role matrix tested with separate test accounts.
5. Backup restore completed.
6. Retention, privacy, access request, and incident procedures approved.
7. Staff instructed not to send confidential data to unapproved AI tools.
