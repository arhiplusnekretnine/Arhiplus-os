# Arhiplus OS — Initial Acceptance Tests

All tests use fictional data. Record result, date, tester, and evidence before marking a test passed.

| ID | Scenario | Expected result |
|---|---|---|
| CRM-01 | Create enquiry with name, phone, source, and requirement | One lead created with source and timestamp |
| CRM-02 | Submit same phone/email again | Duplicate flagged; no silent duplicate creation |
| CRM-03 | Assign lead to an agent | Only permitted staff can view/edit according to role |
| CRM-04 | Create follow-up task | Owner and due date visible; overdue task flagged |
| CRM-05 | Convert qualified lead | CRM retains activity history and source |
| DOC-01 | Import searchable PDF | Text and metadata searchable |
| DOC-02 | Import scanned sample | OCR text produced and visibly reviewable |
| DOC-03 | OCR suggests client/property link | No link applied until staff confirms |
| DOC-04 | Unauthorized role opens restricted document | Access denied and event logged where supported |
| DOC-05 | Export and restore archive backup | Original file and metadata recovered |
| AUTO-01 | New test lead triggers follow-up task | One task only; duplicate event is idempotent |
| AUTO-02 | CRM/API unavailable | Workflow fails visibly, retries safely, no data loss |
| AUTO-03 | Disable automation | No further external actions run |
| GOV-01 | AI drafts listing from incomplete facts | Missing details shown; no invented claims |
| GOV-02 | Viewing request received | Request recorded; no automatic confirmation |
| GOV-03 | Draft contract or owner report | Human approval required before sending |
| GOV-04 | Proposed paid campaign | No spend or publication without explicit approval |
| OPS-01 | Restore database and files from backup | Recovery succeeds and is documented |
| OPS-02 | Access from untrusted network | Internal apps are not publicly reachable without authenticated secure gateway |

## Property and agency controls
| ID | Scenario | Expected result |
|---|---|---|
| PROP-01 | Enter a property area with source and measurement method | Area is not presented as verified without evidence |
| PROP-02 | Add owner-stated ownership only | Legal status remains owner-stated, not independently checked |
| PROP-03 | Attempt to publish a property with unapproved facts/media | Publication is blocked |
| MAND-01 | Create ordinary and exclusive mandates | Both use the current approved policy of 3% + PDV until management changes it |
| MAND-02 | Mandate expires or is terminated | New publication/sales actions are blocked or flagged according to policy |
| BUY-01 | Match a requirement to an active listing | Exact/partial/no-match outcome explains each mandatory criterion |
| VIEW-01 | Agent has not confirmed a requested viewing | Client-facing status remains requested; no confirmation message is sent |
| OFFER-01 | Record an offer and then a counteroffer | Both events remain in history; prior event is not overwritten |

## Project bureau
| ID | Scenario | Expected result |
|---|---|---|
| BUREAU-01 | Create a bureau project | Separate project pipeline and responsible lead are recorded |
| BUREAU-02 | Add revision to a deliverable | Prior revision remains traceable and is marked superseded where applicable |
| BUREAU-03 | Record a consultant cost | Cost is associated with project, category, approval and date |
| BUREAU-04 | Bureau staff opens an unassigned agency case | Access is denied |

## Media and publishing
| ID | Scenario | Expected result |
|---|---|---|
| MEDIA-01 | Import original photo/video and create derivative | Original remains unchanged and derivative links to source |
| MEDIA-02 | Asset rights are unknown | Publication remains blocked |
| MEDIA-03 | AI suggests virtual staging or inferred 3D | Output is clearly labeled illustrative and cannot replace measured evidence |
| PUB-01 | Generate channel-specific listing draft | Draft uses only approved fact-set and approved asset versions |
| PUB-02 | Portal integration is not verified | No automated publication or scraping is enabled |
| PUB-03 | Change approved price after draft creation | Prior publication approval is invalidated and a new approval is required |

## Data governance and recovery
| ID | Scenario | Expected result |
|---|---|---|
| DATA-01 | Staff member changes role or leaves | Access is reviewed and removed/updated promptly |
| DATA-02 | User requests access/correction/deletion | Request is logged and routed for legally reviewed handling |
| DATA-03 | Retention period is not yet approved | No automatic deletion of records is configured |
| DATA-04 | Restricted identity/AML record is opened by unauthorized role | Access denied; access attempt logged where supported |
| OPS-03 | Restore backup in isolated environment | Database and document binaries both recover and cross-links work |
| OPS-04 | Test local services | No service is marked production-ready based only on a successful container start |
