# ordering

**Package:** `@atlas/app-atlas-monolith` · **Module class:** `OrderingModule`

## One sentence (fill it in, no "and")

> OrderingModule turns a buyer's cart intent into a committed order.

Events out: `OrderPlacedEvent` (v1). Events in: none yet. Owns the `orders` table and nothing else's.

If the sentence needs "and", split the module: two capabilities in one module is the same failure
as `controllers/` + `services/`, just one level down.

## Public surface

Allowed for other modules: `ordering.module.ts`, `application/ports/*`, `api/dto/*`.
Forbidden (fails `pnpm arch`): deep imports into `domain/`, `application/use-cases/`,
`infrastructure/`. Need data from a sibling? Pass an id, inject its port, or subscribe to its event.

## TODO(you)

- [ ] `domain/` — invariants, state machine, money math; `Money` from `@atlas/shared-kernel`, never float
- [ ] `application/ports/` — the interfaces and DI tokens this module owns (repository, clock, id, outbox)
- [ ] `application/use-cases/` — one public method, one transaction, idempotency handled here
- [ ] `infrastructure/` — adapter + mapper; no business decisions
- [ ] `api/` — thin controller: DTO -> command -> one use-case; no rules
- [ ] tests per layer (docs/04 §6): domain unit, use-case with fakes, adapter integration, e2e

## Decisions to record in this file

- transaction boundary, and what is NOT inside it (no broker/HTTP call in a DB tx: use the outbox)
- failure modes you chose explicitly (duplicate submit, price change, relay down)
- what this module emits and consumes (event names + version)

## Folder map (every folder has its own README explaining the rule)

| Folder | Write there | Enforced by |
| --- | --- | --- |
| `api/` | controller + DTO + presenter — thin, no rules | ESLint: no ORM in api/ |
| `application/` | use-cases, ports, event handlers — one transaction per use-case | ESLint: @nestjs/common only |
| `domain/` | entities, value objects, events, policies, errors — zero npm imports | ESLint + `pnpm arch` |
| `infrastructure/` | repository, mapper, clients, outbox — technology only | `pnpm arch`: never imported by domain/ |

## Build order (what already exists, what is TODO)

| Step | File | State |
| --- | --- | --- |
| 1 | `domain/errors/domain-error.ts` | done — the base error type |
| 1 | `domain/entities/order.ts` | `place()` + `totalMinor` are TODO(you) |
| 2 | `application/ports/order.repository.ts` | done — interface + `ORDER_REPOSITORY` token |
| 2 | `application/use-cases/place-order.use-case.ts` | `execute()` is TODO(you) — 6 ordered steps listed |
| 3 | `infrastructure/persistence/postgres-order.repository.ts` | stub — implement, then bind the token |
| 4 | `api/dto/*`, `api/controllers/orders.controller.ts` | wired, DTO validation is TODO(you) |
| 5 | `ordering.module.ts` | wired controller + use-case; port binding is TODO(you) |
| 6 | `src/app.module.ts` | `OrderingModule` imported |
