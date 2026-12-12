# 03 — Repository architecture

Monorepo, pnpm workspaces + Turborepo. One repo because the team is one, contracts change together,
and CI can enforce dependency rules across packages. (Split into polyrepo only when teams and
release cadence genuinely diverge — see ADR-0008.)

Everything below is a **container for your future code**. No implementation is provided.

```
nodejs-path-atlas/
├── apps/                     # deployable, "runnable" processes
│   ├── atlas-monolith/       # stages 1–4: THE product. Everything lives here first.
│   ├── api-gateway/          # stage 5: edge routing, authN, rate limit, tenant resolution
│   ├── bff-web/              # buyer-facing composition (screens, not domains)
│   ├── bff-admin/            # internal ops composition (tenant admins, support)
│   ├── worker-scheduler/     # cron/outbox-relay/DLQ-replay driver (single leader)
│   └── cli/                  # ops tooling: replay, requeue, tenant delete, seed
├── services/                 # stage 5+: bounded-context services
│   ├── identity/
│   ├── tenancy/
│   ├── catalog/
│   ├── ordering/
│   ├── payments/
│   ├── notifications/
│   ├── analytics/            # read-only consumer + projections
│   └── audit/
├── libs/                     # shared, domain-free, versioned
│   ├── contracts/            # OpenAPI/AsyncAPI/JSON Schema + generated types & clients
│   ├── shared-kernel/        # tiny: Money, Currency, TenantId, Result, Clock, IdGenerator
│   ├── platform-config/      # typed, validated env/config loading
│   ├── platform-logging/     # pino setup, correlation, redaction
│   ├── platform-telemetry/   # OTel SDK init, span helpers, metric registry
│   ├── platform-postgres/    # connection, tx manager, unit-of-work, outbox table impl
│   ├── platform-redis/       # cache client, locks, rate limiter primitives
│   ├── platform-messaging/   # broker abstraction, envelope, publisher, consumer base, DLQ
│   ├── platform-http/        # resilience client (timeout/retry/CB), problem+json helpers
│   ├── platform-resilience/  # retry policy, circuit breaker, bulkhead, backoff+ jitter
│   ├── platform-feature-flags/ # flags + experiments client
│   └── platform-testing/     # test builders, fake clock, testcontainers helpers, fixtures
├── tooling/
│   ├── generators/           # scaffolds: new service, new module, new event, new ADR
│   ├── eslint-config/        # one preset, boundary rules (no cross-module deep imports)
│   ├── tsconfig/             # base + per-package presets
│   └── scripts/              # migration runner, schema diff, custom CI helpers
├── infra/
│   ├── docker/               # multi-stage Dockerfiles per app/service
│   ├── k8s/                  # manifests: deployment, svc, hpa, pdb, netpol, secrets ref
│   ├── helm/                 # chart per service, values per env
│   ├── terraform/            # managed infra: DB, cache, broker, buckets, KMS
│   └── local/                # docker-compose: postgres, redis, broker, otel, grafana
├── tests/                    # ONLY cross-cutting tests. Unit tests live next to code.
│   ├── e2e/                  # full journeys J1–J5
│   ├── contract/             # pact consumer/provider, event schema compatibility
│   ├── load/                 # k6 scenarios + reports
│   ├── chaos/                # kill DB / broker / pod scenarios
│   └── security/             # tenant-leak suite, authz matrix, dependency audit
├── ops/
│   ├── slo/                  # SLI/SLO/error-budget definitions as code
│   ├── dashboards/           # Grafana JSON/JSONNET as code
│   ├── alerting/             # alert rules, routing, escalation
│   └── oncall/               # runbooks, playbooks, escalation matrix
├── docs/
│   ├── 01..09 *.md           # this curriculum
│   ├── adr/                  # architecture decision records
│   ├── security/             # threat model, data classification
│   ├── journal/              # your learning log (bugs, numbers, learnings)
│   └── runbooks/             # per-service operational docs
├── .github/workflows/        # CI: lint → typecheck → test → build → scan → deploy
├── pnpm-workspace.yaml
├── turbo.json
├── package.json
└── README.md
```

______________________________________________________________________

## Why each top-level folder exists

| Folder               | Reason it exists                                                   | Why not put it elsewhere                                                                             |
| -------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `apps/`              | A process you can start. Anything with a `main` and an image.      | Services need deploy lifecycle; libraries do not.                                                    |
| `services/`          | Bounded contexts you extracted. One owner, one SLO, one datastore. | Keeping them in `apps/` blurs "process" with "domain boundary".                                      |
| `libs/contracts`     | Interfaces that cross service boundaries: HTTP + event schemas.    | Contracts must be reviewable and versioned *before* implementation.                                  |
| `libs/shared-kernel` | The few concepts every BC agrees on (money, ids).                  | Dangerous if large: model sharing = coupling. Keep < ~10 types.                                      |
| `libs/platform-*`    | Cross-cutting technical capability, domain-free.                   | Copy-pasting tracing setup into 9 services is how drift starts.                                      |
| `tooling/`           | Repo-wide standards: lint, tsconfig, scaffolds.                    | Standards must be one file, not 40 opinions.                                                         |
| `infra/`             | Runtime environments are code too.                                 | Lives apart from app code so app PRs are not blocked by infra PRs, yet same repo for atomic changes. |
| `tests/`             | Tests that need *more than one* package.                           | Unit/integration tests must live next to the code they test.                                         |
| `ops/`               | SLOs, alerts, runbooks.                                            | Observability is a deliverable, not a side quest.                                                    |
| `docs/`              | The reasoning: ADRs, blueprint, journal.                           | Code says *what*, docs say *why* — and *why* rots fastest, so it needs a home.                       |

______________________________________________________________________

## Anatomy of one deployable app (same shape in `apps/` and `services/`)

```
services/ordering/
├── src/
│   ├── main.ts                 # bootstrap only: create app, wire global pipes/filters, listen
│   ├── app.module.ts           # composition root of this service
│   ├── bootstrap/              # startup concerns: config validation, otel init, shutdown hooks
│   │   ├── index.ts
│   │   ├── observability.bootstrap.ts
│   │   └── validation.bootstrap.ts
│   ├── config/                 # service-specific config schema (env → typed object)
│   ├── modules/                # ← vertical slices = business capabilities
│   │   ├── orders/
│   │   │   ├── api/            # transport in: controllers, DTOs, mappers, guards, presenters
│   │   │   │   ├── controllers/
│   │   │   │   ├── dto/
│   │   │   │   └── presenters/
│   │   │   ├── application/    # orchestration: use-cases, ports (in/out), saga handlers
│   │   │   │   ├── use-cases/
│   │   │   │   ├── queries/
│   │   │   │   ├── ports/      # repository/gateway interfaces owned by THIS module
│   │   │   │   └── event-handlers/
│   │   │   ├── domain/         # pure business: entities, VOs, policies, domain events, errors
│   │   │   │   ├── entities/
│   │   │   │   ├── value-objects/
│   │   │   │   ├── events/
│   │   │   │   ├── policies/
│   │   │   │   └── errors/
│   │   │   ├── infrastructure/ # adapters: ORM entities, repo impl, mappers, outbox writer, ACL
│   │   │   │   ├── persistence/
│   │   │   │   ├── clients/    # deep collaborators (catalog ACL, payment client)
│   │   │   │   └── messaging/
│   │   │   └── orders.module.ts
│   │   ├── carts/
│   │   └── returns/
│   ├── shared/                 # in-service reusable bits (NOT cross-service)
│   │   ├── tenancy/            # request tenant context, decorators
│   │   ├── authz/              # policy enforcement helpers
│   │   └── error-mapping/
│   └── types/                  # ambient types/internal declarations
├── migrations/                 # SQL or ORM migrations, forward-only, reviewed
├── test/
│   ├── unit/                   # if not colocated
│   ├── integration/            # Testcontainers, real DB/broker
│   └── fixtures/
├── Dockerfile                  # multi-stage, distroless, non-root
├── README.md                   # purpose, owned BC, SLOs, runbook link, data ownership
└── package.json
```

### Why vertical slices inside `modules/`, not `controllers/` + `services/` + `repositories/`

- A feature change touches one folder instead of four → reviewable diffs, fewer merge conflicts.
- Boundaries are visible: `orders` cannot import `carts/domain/entities` — it must pass an id or
  call a port. Technical-layer folders force you to import across everything.
- Deleting a capability = deleting one folder. In layer-first layouts, dead code survives for years.
- Teams can own slices; nobody fights over `services/`.

### Naming conventions

| Thing           | Convention                                      | Example                                                                             |
| --------------- | ----------------------------------------------- | ----------------------------------------------------------------------------------- |
| Folder          | kebab-case, plural for aggregates/capabilities  | `order-items/`, `payments/`                                                         |
| File            | `<name>.<role>.ts`                              | `place-order.use-case.ts`, `order.repository.ts`                                    |
| Class           | role suffix always                              | `PlaceOrderUseCase`, `OrderController`, `OrderOrmEntity`, `PostgresOrderRepository` |
| Port vs adapter | interface = noun; adapter = technology-prefixed | `OrderRepository` / `PostgresOrderRepository`                                       |
| Event class     | past tense + `Event`                            | `OrderPlacedEvent`                                                                  |
| Command         | imperative + `Command`                          | `PlaceOrderCommand`                                                                 |
| DTO             | transport suffix                                | `CreateOrderRequestDto`, `OrderResponseDto`                                         |
| DI token        | `<NAME>_TOKEN` const or `Symbol`                | `ORDER_REPOSITORY`                                                                  |
| Env var         | SCREAMING_SNAKE with prefix                     | `ORDERING_DB_URL`                                                                   |
| Metric          | `<service>_<subject>_<unit>`                    | `ordering_place_order_duration_ms`                                                  |
| Migration       | timestamp + verb + subject                      | `20250310120000_create_orders`                                                      |
| ADR             | `NNNN-kebab-title.md`                           | `0003-outbox-over-2pc.md`                                                           |

### Dependency law (enforced, not suggested)

```
api → application → domain
infrastructure → application (ports) and domain
domain → nothing (no nest, no orm, no http, no zod)
module boundary: another module may import ONLY its <module>.module.ts + ports/dto contracts
cross-service: only libs/contracts
```

Enforcement tools (stage 1, day one — cheaper than a refactor later):

- ESLint `no-restricted-imports` patterns per folder.
- `dependency-cruiser` rules: forbid `domain → infrastructure`, forbid deep cross-module imports.
- `tsc --noEmit` + path aliases without wildcards (`@ordering/domain` not `@ordering/*`).
- CI job `architecture` that fails the build; a PR that violates it never merges.

### Path aliases (don't fight relative paths)

```
@atlas/contracts, @atlas/shared-kernel, @atlas/platform-*   → libs
@ordering/*                                                 → services/ordering/src
```

Rule: no `../../..` deeper than one level. If you need three, the folder structure is wrong.

______________________________________________________________________

## Where does new code go? (decision tree)

1. Is it started by a human/scheduler/HTTP client? → `apps/` or `services/` entry, not a lib.
1. Is it a business rule? → `<module>/domain` (entity/VO/policy). Never in a controller.
1. Is it coordinating steps? → `<module>/application/use-cases`.
1. Is it talking to a DB/broker/3rd party? → `<module>/infrastructure`.
1. Is it needed by ≥2 services and domain-free? → `libs/platform-*`.
1. Is it a cross-service wire format? → `libs/contracts` (schema first, then generated type).
1. Is it a concept that *every* BC truly shares (Money)? → `libs/shared-kernel` (add reluctantly).
1. Is it a repo-wide rule? → `tooling/`.
1. Is it a test needing 2+ packages? → `tests/`.
1. Otherwise: it probably belongs in the module you were already in.

______________________________________________________________________

## Growth path of the repo (this is the point of the exercise)

| Stage | Repo shape                                                                                             |
| ----- | ------------------------------------------------------------------------------------------------------ |
| 1–4   | `apps/atlas-monolith` + `libs/shared-kernel` + `platform-*` grow; `services/` empty                    |
| 5     | 1–2 contexts extracted to `services/`; `api-gateway` + `contracts/` appear; `tests/contract` activated |
| 6     | `ops/` filled; telemetry becomes a lib everyone imports; load tests in `tests/load`                    |
| 7     | `infra/terraform` real; projections/CDC under `analytics`; retention jobs in `worker-scheduler`        |
| 8     | `docs/blueprint.md` + paved road in `tooling/generators`; fitness functions in CI                      |

Anti-pattern to avoid: creating all 8 services in week one. An empty `services/` folder is a
*reminder of the cost*, not an invitation.
