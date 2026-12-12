# libs/platform-messaging

**Introduced at stage:** stage 4
**Purpose:** Broker abstraction, event envelope, publisher (via outbox), consumer base with ack-after-work, dedupe, retry policy, DLQ.

## Rules

- Domain-free. If it needs to know what an Order is, it does not belong here.
- Public surface = `src/index.ts` only. No deep imports from consumers (lint-enforced).
- Every export is a promise to 8 other packages: add reluctantly, delete aggressively.

## TODO(you)

- [ ] envelope with eventId/correlationId/causationId/tenantId/schemaVersion
- [ ] consumer base: graceful drain, max receives, DLQ, replay tool
- [ ] idempotency store (inbox) committed with the side effect
