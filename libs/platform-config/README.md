# libs/platform-config

**Introduced at stage:** stage 1
**Purpose:** Typed, validated configuration loading. `process.env` is read exactly once, here. App refuses to start on invalid config.

## Rules

- Domain-free. If it needs to know what an Order is, it does not belong here.
- Public surface = `src/index.ts` only. No deep imports from consumers (lint-enforced).
- Every export is a promise to 8 other packages: add reluctantly, delete aggressively.

## TODO(you)

- [ ] schema per service (zod/joi), fail-fast, redacted dump of resolved config at boot
- [ ] lint rule: no `process.env` outside this lib
