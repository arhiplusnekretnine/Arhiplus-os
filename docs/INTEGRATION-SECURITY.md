# Arhiplus OS — Integration Security Contract

Every external integration must satisfy these controls before activation.

## Credentials
- Use a dedicated service account where possible.
- Grant minimum scopes.
- Keep credentials in private environment configuration or a secret manager.
- Never put tokens in Git, logs, URLs, screenshots, or prompts.
- Rotate credentials after staff departure or suspected exposure.

## Data transfer
- Document exact fields sent and received.
- Do not transmit identity/AML records to general automation steps or AI models unless explicitly approved and legally reviewed.
- Minimize personal data and define retention/deletion.
- Use TLS for external traffic.
- Validate webhook signatures where supported.
- Reject unexpected payloads and sanitize logs.

## Workflow reliability
- Idempotency key for every create/update action.
- Retry transient errors with bounded backoff.
- Dead-letter or failure log for repeated errors.
- Manual kill switch.
- Alert on repeated failures.
- Record source record ID, run ID, action, result, and approver.

## Human approval
Require a human approval step before external messages, publications, paid campaigns, viewing confirmations, offers, price changes, contract delivery, owner reports, or financial actions.

## Integration review record
For each integration record: owner, purpose, official documentation URL, scopes, fields, cost, limits, data region, retention, test evidence, rollback and review date.
