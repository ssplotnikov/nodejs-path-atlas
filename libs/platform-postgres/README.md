# libs/platform-postgres

**Introduced at stage:** stage 2
**Purpose:** Connection/pool, Unit of Work / transaction manager, outbox table adapter, migration runner glue.

## Rules

- Domain-free. If it needs to know what an Order is, it does not belong here.
- Public surface = `src/index.ts` only. No deep imports from consumers (lint-enforced).
- Every export is a promise to 8 other packages: add reluctantly, delete aggressively.

## TODO(you)

- [ ] transaction boundary helper so a use-case owns exactly one tx
- [ ] pool sizing from config, statement timeout, slow-query log
- [ ] outbox writer that participates in the same tx
