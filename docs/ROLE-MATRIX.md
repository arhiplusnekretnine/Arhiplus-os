# Arhiplus OS — Role and Permission Matrix

This is the target permission model. Map it to each selected application and verify with separate test accounts; a dashboard link is not a permission.

| Capability | Management | Agent | Marketing | Finance | Bureau staff | System admin |
|---|---|---|---|---|---|---|
| Global configuration | Yes | No | No | No | No | Technical only |
| All agency leads | Yes | Assigned | Approved fields | Limited | No by default | Technical access |
| Agency property records | Yes | Assigned | Publish-approved fields | Limited | No by default | Technical access |
| Buyer requirements | Yes | Assigned | No | No | No | Technical access |
| Viewings/offers | Approve/oversight | Assigned | No | Payment status only | No | Technical access |
| Contracts/identity/AML | Authorized roles only | Minimum required | No | Minimum required | No | No routine access |
| Marketing assets | Approve | Submit | Manage approved assets | Budget visibility | Project assets only | Technical access |
| Commission/invoices | Yes | Own-case status | No | Yes | Bureau finance only | No routine access |
| Bureau projects | Yes | No by default | Approved assets | Cost/payment scope | Assigned | Technical access |
| Staff and roles | Yes | No | No | No | No | Technical provisioning |
| Audit logs | Yes | Own activity as allowed | Own activity as allowed | Finance scope | Assigned scope | Security operations |

## Rules
- Default deny; grant the minimum needed.
- Individual accounts; MFA wherever supported.
- Separate administrator from daily work account.
- Restrict AML/KYC and identity records to specifically authorized staff.
- Test direct URL/API access, not only menu visibility.
- Review access after role changes and staff departure.
- Log exports, permission changes, and sensitive record access where supported.
