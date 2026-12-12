# libs/platform-logging

**Introduced at stage:** stage 1
**Purpose:** pino setup: JSON logs, request id, correlation id, tenant id, PII redaction, level per env.

## Rules

- Domain-free. If it needs to know what an Order is, it does not belong here.
- Public surface = `src/index.ts` only. No deep imports from consumers (lint-enforced).
- Every export is a promise to 8 other packages: add reluctantly, delete aggressively.

## TODO(you)

- [ ] redaction paths for email/token/authorization/cookie
- [ ] correlation id propagated from HTTP header and message headers
- [ ] a test that asserts no PII is logged
