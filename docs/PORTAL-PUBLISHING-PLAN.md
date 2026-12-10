# Arhiplus OS — Portal and Social Publishing Plan

## Principle
One approved property record should produce channel-specific drafts. Publishing remains manual until an official API/feed, contract permission, and test account are confirmed for each destination.

## Target channels
| Channel | Intended workflow | Current state | Next verification |
|---|---|---|---|
| Arhiplus website | Approved listing feed/API | Not connected | Identify website platform, admin/API/feed capability |
| OLX.ba | Listing draft / supported feed | Unverified | Ask OLX for current business API/feed terms and account eligibility |
| GoHome | Listing distribution | Unverified | Obtain written integration/feed specification |
| Nekretnine.ba | Listing distribution | Unverified | Obtain supported import/feed format and update/delete rules |
| Indomio | Listing distribution | Unverified | Confirm partner account and feed/API access |
| BH Nekretnine | Listing distribution | Unverified | Confirm feed/API and commercial conditions |
| Retrica | Unclear product/service | Unverified | Identify exact destination and intended listing feature before integration |
| Facebook / Instagram | Approved social content | Not connected | Verify Business Portfolio ownership, page/Instagram linkage, app permissions, review and account security |

## Canonical listing payload
- Internal property ID and external listing reference.
- Publication title and description per language.
- Approved property type, location granularity, area with measurement method, room count, floor, features and asking price.
- Contact route and agent attribution.
- Approved media asset IDs and captions.
- Publication approval ID/version and effective timestamp.
- Channel listing ID, status, last sync time, and last error.

Do not export owner personal details, internal notes, buyer records, legal documents, exact parcel references, or unapproved claims.

## Sync behavior
- Create/update/delete are separate explicit operations.
- Store each channel's external ID and status.
- Use idempotency keys or stable external references to avoid duplicate listings.
- Retry transient errors with bounded backoff; never repeat an uncertain create blindly.
- Keep a reconciliation report showing local vs channel status.
- If an API is unavailable, produce a human-ready export file or copy pack rather than scraping or browser automation that violates terms.

## Approval gate
Every outgoing listing and social post must carry:
- Approved property fact-set version.
- Approved media derivative version(s).
- Human approver and approval time.
- Destination channel(s).
- Paid budget and campaign dates, if any.
- Final published URL/ID after confirmation.

AI may draft. It may not publish, alter asking price, claim legal status, or start paid campaigns without explicit human approval.

## Evidence required before enabling a channel
1. Official documentation or written provider confirmation.
2. Account eligibility and permission scopes.
3. Terms of service and fees.
4. Field mapping and media limits.
5. Test listing in a sandbox/test account.
6. Update, withdrawal, deletion, retry, and duplicate tests.
7. Owner approval to activate the connection.
