# Server-side connector clients

- PedraClient: API wrapper for photo enhancement, virtual staging, object removal, listing video, floor plans, virtual tours and social publishing. A real API key and commercial approval are required.
- FrappeClient: minimal REST wrapper for the isolated Frappe CRM pilot. Use a dedicated least-privilege API user.

Both import server-only and must never be bundled into browser code. The clients intentionally avoid logging request bodies, credentials or provider response payloads.

Before production:
1. Add provider-specific Zod schemas and allow-listed fields.
2. Add idempotency store and job queue.
3. Add webhook signature verification where applicable.
4. Add per-provider rate limits, retries and kill switch.
5. Persist approval ID and approved facts/media version.
6. Add integration tests against a provider sandbox.
7. Verify current vendor API version and terms before enabling writes.

No real credentials are present in this repository.
