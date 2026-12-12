# 04 — NestJS layering rules (the laws, with reasons)

Read once, then treat as a checklist in every code review.

______________________________________________________________________

## 1. The request lifecycle — know the order by heart

```
incoming request
  → middleware (raw: cors, helmet, body limits, request-id)      [no DI-injected domain deps]
  → guards (authN → authZ → tenant resolution → quota)          [cheap, no DB writes]
  → interceptors (pre: logging/tracing/metrics)
  → pipes (validation + transformation → transport DTO)
  → controller (thin: map DTO → command, call one use-case)
  → use-case (transaction boundary, orchestration)
  → domain (invariants, no I/O)
  → infrastructure (repositories, clients)
  ← interceptor post (response mapping, timing, cache headers)
  ← exception filter (domain error → problem+json)
```

Consequences you will be asked about:

- **AuthZ belongs in guards for the coarse check and in the use-case for the fine check.**
  Guards can be bypassed by a worker/consumer path; the use-case cannot.
- **Pipes cannot see the DB.** If validation needs the DB (uniqueness), it is a use-case rule,
  not a DTO rule — otherwise you do a query inside validation and again in the use-case.
- **Interceptors wrap the whole controller**, so throwing there can mask real errors (classic
  "catch and return null" bug).

______________________________________________________________________

## 2. Module anatomy: one module = one capability

A Nest module must be explainable in one sentence without "and": `OrdersModule` handles cart→order
commitment; `PaymentsModule` handles money movement. If you need "and", split it.

```
OrdersModule
├── imports:     ONLY what this module needs (DbModule, OutboxModule, CatalogPortModule)
├── controllers: HTTP/queue entry points (thin)
├── providers:   use-cases, domain services, repository adapters, policy objects
└── exports:     minimal — ports/contracts other modules may use. Nothing else.
```

**Rules**

- ✓ Export interfaces/providers, never the whole module's guts.
- ✓ One `*.module.ts` per capability; `app.module.ts` only composes.
- ✗ No "SharedModule" that everything imports (becomes a god object in 3 months).
- ✗ No `forwardRef` — it means two capabilities are actually one, or an event is missing.
- ✗ No repository provider exported outside its module. Others use your port or an event.

**Circular dependency triage (in order, before `forwardRef`)**

1. Should this be an event instead of a call? (most common fix)
1. Is one module doing two jobs? Split.
1. Should the shared piece move down into `shared-kernel` or a port module?
1. Only then consider `forwardRef` + a code comment explaining why it is unavoidable.

______________________________________________________________________

## 3. Layer responsibilities (hexagonal-lite)

| Layer             | May contain                                                                   | Forbidden                            |
| ----------------- | ----------------------------------------------------------------------------- | ------------------------------------ |
| `api/`            | controllers, DTOs, mappers, presenters, guards used only here                 | business rules, transactions         |
| `application/`    | use-cases, commands/queries, ports (interfaces), saga steps, event handlers   | ORM, Nest HTTP objects, raw SQL      |
| `domain/`         | entities, value objects, domain events, policies, domain errors               | any import from npm, Nest, ORM, HTTP |
| `infrastructure/` | ORM entities, repository impl, mappers, outbox writer, external clients (ACL) | business decisions                   |

Practical test: **can you unit-test the domain with zero mocks?** If not, an import is leaking.

### Use-case contract (shape, not code)

- one public method, one transaction
- input = command (already validated, already authorized)
- output = domain result or a DTO-safe result type
- no HTTP concepts (no `HttpException`, no `Request`, no status codes)
- idempotency handled here (key + fingerprint check), not in the controller

### Transaction rules

- Transaction boundary = use-case boundary. Repository methods never open transactions.
- Never perform HTTP/broker I/O inside a DB transaction; write to outbox instead.
- One aggregate per transaction; multi-aggregate = events + eventual consistency.
- Prefer optimistic concurrency; use row locks only where contention is proven by a metric.

______________________________________________________________________

## 4. Dependency injection rules

| Rule                                                                                               | Why                                                                                |
| -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Singleton by default. No `Scope.REQUEST` unless audited.                                           | request scope cascades: every injected provider becomes per-request, killing perf. |
| Inject by token for ports (`ORDER_REPOSITORY`), by class only for internal collaborators.          | lets you swap adapters and keeps the module boundary honest.                       |
| No `useFactory` magic without a comment naming the trade-off.                                      | future-you cannot debug what a factory built.                                      |
| No pulling providers via `app.get()` inside business code.                                         | that is a service locator, untestable.                                             |
| `@Injectable()` on a class that nothing injects = dead code. Delete.                               |                                                                                    |
| Request-scoped data (tenant, user, trace) → use `AsyncLocalStorage`, not request-scoped providers. | zero DI cascade, works from workers too.                                           |

Multi-tenancy note: the tenant context must be **ambient** (ALS) so a repository adapter can enforce
`WHERE tenant_id = current_tenant` without every method taking a tenant param. Then write a test
that fails if any query runs without tenant context.

______________________________________________________________________

## 5. Configuration, validation, errors

- Config: one schema (zod/joi) validated at boot; app **refuses to start** on invalid config.
  Access config through a typed provider, never `process.env` in business code.
- Validation: global `ValidationPipe` with `whitelist`, `forbidNonWhitelisted`, `transform`,
  `enableImplicitConversion: false` (implicit conversion silently turns "1,5" into 15).
- Transport DTOs ≠ domain input. Map explicitly. Same for output: presenters build responses,
  entities never leave the application layer.
- Errors: domain error types → one filter → RFC 7807 `problem+json` with `code`, `traceId`,
  `details`. Log 5xx as errors with stack; log 4xx as info without stack. Never leak internal codes.
- Never `throw new Error("something")` for expected branches; never return 200 with `{error}`.

______________________________________________________________________

## 6. Testing per layer (what to test where)

| Layer          | Test type                       | Speed | What it proves                                       |
| -------------- | ------------------------------- | ----- | ---------------------------------------------------- |
| domain         | unit, no mocks                  | ms    | invariants, state machine, money math                |
| application    | unit with fake ports            | ms    | orchestration, idempotency, error paths              |
| infrastructure | integration (Testcontainers)    | s     | SQL correctness, mappers, tx, outbox                 |
| module wiring  | Nest `Test.createTestingModule` | ms    | DI graph resolves, guards bound, filters applied     |
| API            | e2e supertest                   | s     | status codes, validation, authz matrix, problem+json |
| cross-service  | contract + journey e2e          | 10s+  | compatibility, saga happy/sad paths                  |

Pyramid reframed for a modular monolith: **many domain/application units, a solid layer of
module-integration tests, a thin e2e of journeys J1–J5, plus non-functional suites**
(load, chaos, security). Coverage number is a smoke detector, not a goal.

______________________________________________________________________

## 7. Health, lifecycle, shutdown

- `/health/live` = process alive (no dependencies). `/health/ready` = can serve (DB/broker reachable).
  K8s liveness uses live; readiness gates traffic. Mixing them causes restart loops.
- Startup: validate config → init telemetry → connect dependencies → start consumers **after**
  readiness passes.
- Shutdown (`SIGTERM`): flip readiness to false → stop accepting new work → drain in-flight →
  flush telemetry → close pools. Without this, every deploy loses messages.
- Never `process.exit(0)` in business code.

______________________________________________________________________

## 8. Sensible defaults to adopt in stage 1 (and never revisit)

- `@nestjs/terminus` for health, `nestjs-pino` for logs, `class-validator` + `class-transformer`
- global prefix `/v1` per app, versioning strategy decided once (URI for public, header for internal)
- exception filter + validation pipe + config module registered once in `bootstrap/`
- `helmet`, CORS allowlist from config, body limit 1 MB (except upload endpoints)
- OpenAPI generated and committed; CI fails on breaking diff
- strict TS + `noUncheckedIndexedAccess`; `any` only via an eslint-disable with a reason and an expiry
