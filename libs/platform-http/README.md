# libs/platform-http

**Introduced at stage:** stage 4
**Purpose:** Resilient HTTP client for outbound calls: timeouts, retries with jitter, circuit breaker, bulkhead, problem+json helpers.

## Rules

- Domain-free. If it needs to know what an Order is, it does not belong here.
- Public surface = `src/index.ts` only. No deep imports from consumers (lint-enforced).
- Every export is a promise to 8 other packages: add reluctantly, delete aggressively.

## TODO(you)

- [ ] no client without a timeout (default deny)
- [ ] retry only retryable classes; retry budget
- [ ] trace header propagation
