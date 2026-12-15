# health

**Package:** `@atlas/app-atlas-monolith` · **Module class:** `HealthModule`

## One sentence (fill it in, no "and")

> HealthModule handles ______.

If the sentence needs "and", split the module: two capabilities in one module is the same failure
as `controllers/` + `services/`, just one level down.

## Public surface

Allowed for other modules: `health.module.ts`, `application/ports/*`, `api/dto/*`.
Forbidden (fails `pnpm arch`): deep imports into `domain/`, `application/use-cases/`,
`infrastructure/`. Need data from a sibling? Pass an id, inject its port, or subscribe to its event.

## Folder map (each has its own README)

| Folder | What you write there |
| --- | --- |
| `api/` | controllers, DTOs, presenters — thin, no rules |
| `application/` | use-cases, ports, event handlers — orchestration, one transaction |
| `domain/` | entities, value objects, events, policies, errors — zero npm imports |
| `infrastructure/` | repository/adapter/clients — technology, no business decisions |

## Build order (do not skip ahead)

1. `domain/` — write the invariants as types, then the unit tests (zero mocks)
2. `application/ports/` — the interfaces you need, then the uses-case with fake ports
3. `infrastructure/` — the adapter + mapper, then an integration test on a real DB
4. `api/` — the thin controller, then the e2e test
5. wire it in `src/app.module.ts` and bind the port to the adapter in `health.module.ts`

## TODO(you)

- [ ] write the one-sentence purpose above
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
