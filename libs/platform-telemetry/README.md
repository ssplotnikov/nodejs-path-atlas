# libs/platform-telemetry

**Introduced at stage:** stage 6
**Purpose:** OTel SDK init, span helpers, metric registry, W3C context propagation over HTTP and broker.

## Rules

- Domain-free. If it needs to know what an Order is, it does not belong here.
- Public surface = `src/index.ts` only. No deep imports from consumers (lint-enforced).
- Every export is a promise to 8 other packages: add reluctantly, delete aggressively.

## TODO(you)

- [ ] init before Nest app creation
- [ ] spans for DB queries and broker publish/consume
- [ ] head+tail sampling policy, bounded metric labels
