# Arhiplus OS — Production Go-Live Checklist

No production launch until every mandatory item is checked and signed by the responsible owner.

## Repository and code
- [ ] Repository visibility is Private.
- [ ] Scan current files and full Git history for secrets and personal data.
- [ ] Pin tested container versions/digests.
- [ ] Review dependencies and release notes.
- [ ] Keep production configuration and backups outside Git.

## Hosting and access
- [ ] Linux VPS provider, location, cost and owner approved.
- [ ] Domain and DNS approved.
- [ ] TLS certificates and renewal tested.
- [ ] VPN or authenticated access gateway enabled.
- [ ] Firewall deny-by-default.
- [ ] Databases, Redis/Valkey and Docker management ports not public.
- [ ] MFA and individual accounts enabled.
- [ ] Role matrix tested against UI and direct API access.

## Data and privacy
- [ ] Data controller/processor roles and vendor terms reviewed.
- [ ] Privacy notice and lawful processing basis reviewed.
- [ ] Retention schedule and deletion process approved.
- [ ] AML/KYC requirements and restricted access reviewed by qualified local adviser.
- [ ] Data export/access request and incident response procedures documented.
- [ ] Staff trained on AI and confidential data boundaries.

## Reliability
- [ ] Database and document backups encrypted.
- [ ] Off-host backup copy exists.
- [ ] Application configuration and encryption secrets backed up securely.
- [ ] Restore test completed and timed.
- [ ] Monitoring and disk-space alerts enabled.
- [ ] Update and rollback procedure documented.
- [ ] Responsible maintenance owner assigned.

## Business acceptance
- [ ] Fictional CRM tests pass.
- [ ] Paperless OCR and retrieval tests pass.
- [ ] Automation idempotency, retries, logs and kill switch pass.
- [ ] Agency workflows pass.
- [ ] Project-bureau workflows pass.
- [ ] Client/owner communications and reports require human approval.
- [ ] Each external integration has documented official API, permissions, costs and owner.
- [ ] Management signs acceptance.
