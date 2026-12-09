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
