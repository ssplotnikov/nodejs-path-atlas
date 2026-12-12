# libs/platform-testing

**Introduced at stage:** stage 1
**Purpose:** Test kit: builders/factories, fake clock, fake ids, Testcontainers helpers, HTTP fixture server.

## Rules

- Domain-free. If it needs to know what an Order is, it does not belong here.
- Public surface = `src/index.ts` only. No deep imports from consumers (lint-enforced).
- Every export is a promise to 8 other packages: add reluctantly, delete aggressively.

## TODO(you)

- [ ] domain builders so tests read like business rules
- [ ] deterministic clock/id (no flaky tests)
- [ ] container helpers (postgres, broker, redis) with one-line setup
