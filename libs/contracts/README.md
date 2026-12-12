# libs/contracts

**Introduced at stage:** stage 5
**Purpose:** OpenAPI + AsyncAPI/JSON Schema + generated types and clients. The ONLY place cross-service wire formats live. Schema first, code second.

## Rules

- Domain-free. If it needs to know what an Order is, it does not belong here.
- Public surface = `src/index.ts` only. No deep imports from consumers (lint-enforced).
- Every export is a promise to 8 other packages: add reluctantly, delete aggressively.

## TODO(you)

- [ ] contracts/openapi/*.yaml per service (additive-only changes)
- [ ] contracts/events/*.schema.json with schemaVersion
- [ ] a CI check that fails on breaking changes
- [ ] generated client/types, committed and reviewed
