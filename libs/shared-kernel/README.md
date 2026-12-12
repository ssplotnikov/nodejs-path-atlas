# libs/shared-kernel

**Introduced at stage:** stage 1
**Purpose:** The few concepts every bounded context truly shares: Money, Currency, TenantId, MemberId, Result, Clock, IdGenerator, DomainError. Keep it under ~10 types or it becomes a shared *database* of models.

## Rules

- Domain-free. If it needs to know what an Order is, it does not belong here.
- Public surface = `src/index.ts` only. No deep imports from consumers (lint-enforced).
- Every export is a promise to 8 other packages: add reluctantly, delete aggressively.

## TODO(you)

- [ ] Money + Currency with integer minor units and a rounding policy
- [ ] Result/Either or explicit domain errors (pick one, forever)
- [ ] Clock + IdGenerator ports (testability: no Date.now() in domain)
- [ ] a written rule: adding a type here requires an ADR
