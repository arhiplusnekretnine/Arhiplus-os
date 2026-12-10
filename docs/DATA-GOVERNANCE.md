# Arhiplus OS — Data Governance and Retention Design

This is an implementation baseline, not a legal opinion or a substitute for a Bosnia and Herzegovina privacy/AML review.

## Data classification
| Class | Examples | Access baseline |
|---|---|---|
| Public | Approved listing, public company contact | Public only after publication approval |
| Internal | Staff tasks, non-sensitive operating notes | Staff by role |
| Confidential | Client contact details, contracts, offers, invoices | Assigned staff and authorized management |
| Restricted | Identity evidence, AML/KYC material, source-of-funds evidence, sensitive legal records | Explicitly authorized roles only; no routine technical/admin access |

## Collection minimization
- Collect only information needed for a defined business purpose.
- Record the source and date for client/property facts.
- Keep consent/preferences and communication channel choices where applicable.
- Do not place personal data in GitHub issues, commits, test fixtures, screenshots, or demo exports.
- Use synthetic data for development and training.

## Access lifecycle
1. Individual account per staff member; no shared logins.
2. Default deny and least privilege.
3. Separate technical administration from business approval.
4. Restrict sensitive archive classes independently of CRM menu permissions.
5. Remove or change access promptly after role change or departure.
6. Review restricted access periodically and log exports where supported.

## Retention and deletion
Before production, management must approve a retention schedule by record class based on applicable legal, accounting, contractual, AML and limitation-period obligations. Do not guess one universal retention period. The system should support:
- retention-policy reference and review date;
- legal hold / investigation hold;
- authorized deletion or anonymization workflow;
- evidence of who approved and executed disposal;
- preservation of records that must legally be retained.

## Incident response
1. Stop affected integration/account and preserve logs.
2. Inform the designated responsible person.
3. Determine affected records, systems, people, and time window.
4. Rotate exposed credentials and revoke sessions/tokens.
5. Restore from a known-good backup only after scope is understood.
6. Record decisions, notifications, corrective actions, and lessons learned.
7. Resume only after access and data integrity checks.

## Backup baseline
- Database and document binaries must both be backed up.
- Encrypt backups before off-host transfer.
- Keep credentials separate from backup files.
- Define recovery point objective (RPO) and recovery time objective (RTO) before production.
- Test restoration to an isolated environment and record evidence.
- A successful backup job without a successful restore is not an accepted backup.

## Legal review required
Qualified local review must confirm privacy notices, lawful bases, data-subject request handling, processor agreements, cross-border hosting/transfers, AML/KYC obligations, retention periods, and breach notification requirements before real client records are entered.
