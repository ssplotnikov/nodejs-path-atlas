# libs/platform-resilience

**Introduced at stage:** stage 4
**Purpose:** Policy primitives shared by HTTP and broker paths: backoff+jitter, breaker, bulkhead, timeout wrapper.

## Rules

- Domain-free. If it needs to know what an Order is, it does not belong here.
- Public surface = `src/index.ts` only. No deep imports from consumers (lint-enforced).
- Every export is a promise to 8 other packages: add reluctantly, delete aggressively.

## TODO(you)

- [ ] one place for retry policy math (tests for jitter bounds)
- [ ] breaker state exposed as a metric
