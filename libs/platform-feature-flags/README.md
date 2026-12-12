# libs/platform-feature-flags

**Introduced at stage:** stage 5
**Purpose:** Runtime flags and experiment assignment: per tenant, per percentage, deterministic hashing, kill-switch semantics.

## Rules

- Domain-free. If it needs to know what an Order is, it does not belong here.
- Public surface = `src/index.ts` only. No deep imports from consumers (lint-enforced).
- Every export is a promise to 8 other packages: add reluctantly, delete aggressively.

## TODO(you)

- [ ] deterministic assignment on subject id
- [ ] flag reads cached with a bounded staleness window
- [ ] exposure events for experiments
