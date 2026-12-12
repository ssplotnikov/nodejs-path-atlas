# 13 — Hands-on steps (self-contained: read this with no internet, no LLM)

Two readers, one file:

- **You, offline:** read the step, do the step, tick the checkbox. Every step says *exactly* which file
  to create, what it must contain, and how to prove it works. No outside knowledge required —
  the minimum theory needed is inside the step.
- **An agent/dumb LLM:** read §0 rules, then execute steps in order. Never skip a checkbox. Never
  write code for a step marked **YOU WRITE**. Never invent files that are not listed.

Everything below assumes cwd = repo root and commands are copy-pasteable.

______________________________________________________________________

## 0. Rules for any agent doing this work

1. Work in the repo root shown by `pwd`; never create a parallel project.
1. One step per commit, message: `step NN: <what changed>`.
1. If a step says **YOU WRITE**, output only a checklist of what must be true, never the file body.
1. Every step ends with a **Prove it** command. Do not start the next step until it passes.
1. If `Prove it` fails, fix the current step. Never "fix it later" and never disable a check.
1. Never add a dependency without stating why in one line + ADR if it is a one-way door.
1. If you are unsure what a file should contain, read only these files: `docs/03-repo-architecture.md`
   (where things go) and `docs/04-nestjs-layering-rules.md` (what a layer may contain).
1. Do not touch `infra/k8s`, `infra/helm`, `infra/terraform` before stage 5/7.
1. Ban list, enforced in every step: `any`, `process.env` outside `libs/platform-config`,
   `synchronize: true`, `console.log`, business logic in controllers, `forwardRef`.

______________________________________________________________________

## Stage 1 — Foundations (do steps 1–10, ~10 hours)

### Step 1 — Install the toolchain

**Goal:** pnpm 9, node 20, docker, git available.

```bash
node -v      # must be >= 20.11
corepack enable
corepack prepare pnpm@9.12.0 --activate
pnpm -v      # 9.x
docker -v && docker compose version
git -v
```

**Prove it:** all five commands print a version.
**If it fails:** install Node 20 via nvm/official installer, enable corepack again, restart the shell.

### Step 2 — Install dependencies for the whole workspace

```bash
pnpm install
```

**Prove it:** `ls node_modules/.pnpm | head` shows turbo/typescript.
**Note:** there is no app code yet, so nothing builds. That is expected at this step.

### Step 3 — Start local infrastructure

```bash
cp infra/local/.env.example infra/local/.env
pnpm infra:up
docker compose -f infra/local/docker-compose.yml ps
```

**Prove it:** postgres, redis, broker, jaeger, prometheus, grafana, mailhog all show `healthy` or `running`.
**If it fails:** port 5433/6380/5672 busy → change the left side of the port mapping, keep the same
env var defaults in `services/*/.env.example`.
**Write:** one journal entry `docs/journal/01.md`: which ports you changed and why.

### Step 4 — Add the test runner and lint toolchain to the workspace

Create at repo root:

- `tooling/eslint-config/package.json` (name `@atlas/eslint-config`, exports `index.js`)
- `tooling/eslint-config/index.js` — **already exists as a TODO stub**: fill it (§ says what).
- root `devDependencies`: `vitest`, `eslint`, `@typescript-eslint/parser`, `@typescript-eslint/eslint-plugin`,
  `eslint-plugin-import`, `dependency-cruiser`.
  **Prove it:** `pnpm lint` runs and reports "no files matched" or succeeds; `pnpm test` exits 0 with no tests.
  **If it fails:** check workspace globs in `pnpm-workspace.yaml` include `tooling/*`.

### Step 5 — Make TypeScript compile an empty package

Create `libs/shared-kernel/src/index.ts` with `export {};` (already generated).

```bash
pnpm --filter @atlas/shared-kernel build
```

**Prove it:** `libs/shared-kernel/dist/index.js` exists.
**If it fails:** `tooling/tsconfig/lib.json` must have `"composite": false` if you use `build` without
project references; read the error — TS errors are literal.

### Step 6 — First real value object: Money (**YOU WRITE**)

File: `libs/shared-kernel/src/money.ts`, exported from `src/index.ts`.
Requirements:

- integer minor units + ISO currency code; no floats anywhere
- `add`, `subtract`, `multiplyBy(quantity)`, `isZero`, `isNegative`, `equals`, `toString`
- adding different currencies throws a typed error
- constructing with a non-integer amount throws
- tests in `libs/shared-kernel/test/money.test.ts` (vitest): 1.10 + 2.20 = 3.30, currency mismatch,
  negative guard, rounding policy documented in a comment
  **Prove it:** `pnpm --filter @atlas/shared-kernel test` green.

### Step 7 — Clock and IdGenerator ports (**YOU WRITE**)

File: `libs/shared-kernel/src/clock.ts`, `libs/shared-kernel/src/id-generator.ts`.
Requirements: interfaces only + a default system implementation; tests use a fake clock (no flakiness).
**Prove it:** a test that creates an order id twice with a fake generator gets deterministic values.

### Step 8 — Create the monolith's first module

`apps/atlas-monolith` already has `src/main.ts` and `src/app.module.ts` as TODO stubs.
**YOU WRITE** `apps/atlas-monolith/src/main.ts` (checklist is in the file) and
`apps/atlas-monolith/src/config/env.schema.ts` (validate `PORT`, `NODE_ENV`, `LOG_LEVEL`;
unknown/invalid → exit 1 with one line).
Needed dependencies (add once): `@nestjs/core`, `@nestjs/common`, `@nestjs/platform-express`,
`reflect-metadata`, `rxjs`, `class-validator`, `class-transformer`, `helmet`, `zod`.
**Prove it:**

```bash
pnpm --filter @atlas/app-atlas-monolith build
PORT=3000 node apps/atlas-monolith/dist/main.js &
curl -s -o /dev/null -w '%{http_code}' localhost:3000/health/live   # 200
kill %1
ATLAS_PORT=abc node apps/atlas-monolith/dist/main.js                # exit code != 0, one clear line
```

### Step 9 — Global pipe + problem+json filter + health

Create (paths inside `apps/atlas-monolith/src`):

- `bootstrap/validation.bootstrap.ts` — register global `ValidationPipe` with `whitelist: true`,
  `forbidNonWhitelisted: true`, `transform: true`
- `shared/error-mapping/problem-details.filter.ts` — maps DomainError → 4xx, unknown → 500,
  body shape: `{type, title, status, code, traceId, details?}`
- `modules/health/health.controller.ts` + `health.module.ts` — `/health/live` (no deps),
  `/health/ready` (checks DB, returns 503 when down)
  **Prove it:**

```bash
curl -i localhost:3000/health/live        # 200
docker compose -f infra/local/docker-compose.yml stop postgres
curl -i localhost:3000/health/ready       # 503
pnpm infra:up
curl -i -X POST localhost:3000/v1/orders -H 'content-type: application/json' -d '{"lines":[],"evil":1}'
# 400 problem+json mentioning the unknown property, NOT 200 and NOT 500
```

### Step 10 — Stage 1 gate

**Prove it:** run these, all must pass:

```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm arch
```

Then tick stage 1 in `docs/11-job-plan.md` §11 and tag: `git tag stage-01-foundations`.

______________________________________________________________________

## Stage 2 — Persistence + domain (steps 11–20, ~14 hours)

### Step 11 — Choose the data layer and record it

**Decision:** Prisma | TypeORM | Kysely (pick one, write `docs/adr/0003-orm-choice.md` from the template).
Default recommendation: **Kysely** (SQL-first, no lazy-loading lies, easy to keep out of the domain) or
**Prisma** (fastest to start, watch out for its implicit transactions).
**Prove it:** the ADR file exists with options, decision, consequences, switch trigger.

### Step 12 — Local DB and migration tooling

Create `services/ordering/migrations/0001_init.sql` (**YOU WRITE**):

- `orders` (id uuid pk, tenant_id uuid not null, buyer_id uuid not null, status text not null,
  currency char(3), total_minor bigint not null, version int not null default 0,
  created_at timestamptz not null, updated_at timestamptz not null)
- `order_lines` (id, order_id fk, sku, quantity int check > 0, unit_price_minor bigint, currency)
- `idempotency_keys` (tenant_id, key, request_fingerprint, response_json, created_at,
  primary key (tenant_id, key))
- `outbox` (id, aggregate_id, event_type, payload jsonb, occurred_at, published_at nullable, attempts int)
- indexes: `orders(tenant_id, created_at desc)`, `order_lines(order_id)`, `outbox(published_at) where published_at is null`
- every multi-tenant table starts with `tenant_id`; every FK is indexed
  **Prove it:** apply twice on a fresh DB, second run must be a no-op (idempotent) or fail on checksum —
  document which. Then `EXPLAIN ANALYZE` the list query, save it in `docs/journal/02.md`.

### Step 13 — Transaction helper

File: `libs/platform-postgres/src/unit-of-work.ts` (**YOU WRITE**).
Requirement: `withTransaction(fn)` gives the repository the tx handle; nested calls join the outer tx;
the use-case opens it, the repository never does.
**Prove it:** an integration test that throws inside `fn` leaves zero rows written.

### Step 14 — Repository adapter

File: `services/ordering/src/modules/orders/infrastructure/persistence/order.repository.ts` (**YOU WRITE**)
implementing the existing port. Requirements: mapper row↔entity, tenant filter enforced here,
optimistic `update … where version = ?` returning affected row count.
**Prove it:** `services/ordering/test/integration/order.repository.test.ts` green against Testcontainers.

### Step 15 — Order aggregate invariants (**YOU WRITE**)

File already stubbed: `services/ordering/src/modules/orders/domain/entities/order.ts`.
Write `test/unit/order.test.ts` first (red), then make it green.
**Prove it:** `pnpm --filter @atlas/service-ordering test` green, at least 8 domain test cases, zero mocks.

### Step 16 — PlaceOrder use-case (**YOU WRITE**)

File stubbed: `.../application/use-cases/place-order.use-case.ts`. Follow the numbered order in it.
**Prove it:** application test with fake ports proves: duplicate key → replayed result; quota exceeded →
domain error; happy path → order id returned.

### Step 17 — Wire the module

File: `services/ordering/src/modules/orders/orders.module.ts` — bind `ORDER_REPOSITORY` to the adapter,
register the use-case. Then import the module in `apps/atlas-monolith/src/app.module.ts`.
**Prove it:** app boots; `POST /v1/orders` with a valid body creates one row in `orders` (check with psql).

### Step 18 — Controller + DTOs + presenter

Files stubbed under `api/`. Transport only: DTO → command, result → response. 404 for another tenant.
**Prove it:** e2e test: 201, 400 on invalid body, 409/200 on replay, 404 for foreign tenant id.

### Step 19 — N+1 guard test

**YOU WRITE** a test that counts SQL statements of `GET /v1/orders` and asserts ≤ 3.
**Prove it:** the test fails when you deliberately add a per-order query.

### Step 20 — Stage 2 gate

```bash
pnpm verify     # lint + typecheck + unit + arch
pnpm --filter @atlas/service-ordering test:integration
```

Tag `stage-02-persistence`. Update the tracker.

______________________________________________________________________

## Stage 3 — Identity, tenancy, authorization (steps 21–30, ~14 hours)

### Step 21 — Tenant context over AsyncLocalStorage (**YOU WRITE**)

File stubbed: `services/ordering/src/shared/tenancy/tenant-context.ts`.
Rules: `requireTenantId()` throws when absent; context is populated from the verified token only;
propagated into consumer handlers and the CLI.
**Prove it:** a test calls a repository method with no context → throws; the repository leak suite uses this.

### Step 22 — AuthN

Add `identity` slice inside the monolith (later extracted): login with argon2id, access JWT (15 min) +
refresh token rotation, JWKS endpoint, guard that verifies `iss`, `aud`, `exp`, pinned `alg`.
**Prove it:** token with wrong `aud` → 401; expired → 401; valid → 200.

### Step 23 — Deny-by-default guard

Global auth guard + `@Public()` decorator. **Prove it:** remove `@Public()` from health → health
returns 401 (that proves the guard is global). Restore it.

### Step 24 — Permissions (RBAC)

Table `roles`, `role_permissions`, `member_roles` (all with `tenant_id`). Permission strings like
`order:read`, `order:cancel`. One policy object evaluates them.
**Prove it:** an authz matrix test: for each role × each endpoint → expected 200/403.

### Step 25 — One ABAC rule

`order:cancel` additionally requires actor is the buyer or has `order:admin`, enforced **inside the
use-case** (not only the guard).
**Prove it:** a consumer-path test calls the use-case directly with a foreign actor → throws.

### Step 26 — Tenant leak suite

File: `tests/security/tenant-isolation.spec.ts`. Creates tenant A and B data, then asserts every read
endpoint returns 404/empty for B while authenticated as A.
**Prove it:** delete the tenant filter in the repository on purpose → the suite fails loudly. Put it back.
This test is the most valuable file in the repo; never delete it.

### Step 27 — Audit log

Table `audit_entries` (append-only, hash chain: `prev_hash`, `hash`). Record authN outcomes,
authZ denials, money/admin actions.
**Prove it:** a test verifies the chain; there is no update/delete API for this table.

### Step 28 — Log redaction

Configure pino redaction for `req.headers.authorization`, `cookie`, `password`, `email`.
**Prove it:** a test asserts no email/token appears in captured log lines.

### Step 29 — Threat model doc

Create `docs/security/threat-model.md`: 8 risks (STRIDE-lite) with mitigation + test reference.
**Prove it:** each risk names a test file.

### Step 30 — Stage 3 gate

```bash
pnpm verify && pnpm --filter @atlas/service-ordering test:integration && pnpm test -- tests/security
```

Tag `stage-03-security`. Tracker updated.

______________________________________________________________________

## Stage 4 — Async, outbox, idempotency, resilience (steps 31–40, ~14 hours)

### Step 31 — Outbox writer

File: `libs/platform-messaging/src/outbox.ts` (**YOU WRITE**). Insert event row inside the caller's tx.
**Prove it:** kill the process right after commit → the event row still exists.

### Step 32 — Relay

File: `apps/worker-scheduler/src/relay.ts` (**YOU WRITE**). Poll unpublished rows with
`FOR UPDATE SKIP LOCKED`, publish, mark `published_at`, bounded retries, lag metric.
**Prove it:** stop the broker → rows stay unpublished, lag grows; start broker → they drain. No duplicates lost.

### Step 33 — Consumer base

File: `libs/platform-messaging/src/consumer.ts` (**YOU WRITE**): ack **after** work, dedupe by
`eventId` in a table committed with the side effect, max receives → DLQ, graceful drain on SIGTERM.
**Prove it:** replay the same message 5× → exactly one side effect.

### Step 34 — First consumer

Consume `ordering.order.placed` in notifications slice: create a delivery job, dedupe on
(eventId, recipient, channel).
**Prove it:** duplicate burst test → one job.

### Step 35 — DLQ + replay CLI

`apps/cli` subcommand `replay --queue <name> --id <id> --yes`. Prints a machine-readable summary.
**Prove it:** poison message lands in DLQ; after fixing, replay processes it without a deploy.

### Step 36 — Graceful shutdown

**YOU WRITE** the SIGTERM path in `main.ts` and the consumer: readiness false → stop fetching →
drain in-flight → close pools → exit 0.
**Prove it:** load test with k6/autocannon while sending SIGTERM → zero failed requests, zero lost messages.

### Step 37 — Timeouts and retries everywhere

`libs/platform-http`: every client gets a timeout, bounded retries with jitter, circuit breaker.
**Prove it:** a test with a fake slow dependency asserts a timeout error in < configured budget,
and that non-retryable 4xx is not retried.

### Step 38 — Idempotency keys for the API

Table from step 12 + middleware in the use-case path: store fingerprint + response, replay returns it.
**Prove it:** same key twice → one order, second response identical with a replay flag.

### Step 39 — Queue metrics + alert

Emit `outbox_lag_seconds`, `consumer_lag_messages`, `dlq_depth`. Add alert rule in `ops/alerting/`.
**Prove it:** `curl localhost:3000/metrics | grep lag` shows them.

### Step 40 — Stage 4 gate

```bash
pnpm verify && pnpm --filter @atlas/service-ordering test:integration
# duplicate drill
curl -X POST .../v1/orders -H 'idempotency-key: k1' ...   # twice, expect 1 order row
```

Tag `stage-04-async`.

______________________________________________________________________

## Stage 5 — Observability, SLO, load (steps 41–48, ~12 hours) — do this BEFORE any extraction

### Step 41 — OTel tracing

`libs/platform-telemetry`: init before app creation, OTLP exporter to `localhost:4318`.
Spans: inbound HTTP, DB query, broker publish/consume.
**Prove it:** a request appears in Jaeger (localhost:16686) with the DB span as a child.

### Step 42 — Correlation id end to end

HTTP header → ALS context → log lines → message headers → consumer logs.
**Prove it:** grep the same correlation id in app logs and consumer logs.

### Step 43 — SLO files

`ops/slo/checkout.yaml`: SLI definition, target 99.9 %, error budget, multi-window burn-rate alerts.
**Prove it:** file parses (`yq`), and the numbers match `docs/08` NFR table.

### Step 44 — Dashboards

`ops/dashboards/*.json`: RED per route, pool wait, event-loop lag, queue lag.
**Prove it:** import in Grafana (localhost:3001), screenshot saved to `docs/journal`.

### Step 45 — Load test

`tests/load/checkout.js` (k6): place-order scenario, ramping to expected peak ×3.
**Prove it:** report in `docs/journal/05.md`: p50/p95/p99, error rate, DB pool usage, and the first bottleneck.

### Step 46 — Fix one bottleneck with numbers

Find it from a trace or slow query log. **Prove it:** before/after p99 in the journal + the ADR if you
changed a one-way door (index is not an ADR; changing storage engine is).

### Step 47 — Alert that proves itself

Simulate the outage (stop DB/broker), confirm the alert fires within 2 minutes, write the runbook
`docs/runbooks/ordering.md`.
**Prove it:** runbook steps executed literally by someone else (or by you the next day) and they work.

### Step 48 — Stage 5 gate (job-ready point)

```bash
pnpm verify && pnpm --filter @atlas/service-ordering test:integration
```

Tag `stage-05-observability`. **Now start applying** (docs/11 §5): resumes, 8 deep-dives, 10 apps/week.

______________________________________________________________________

## Stage 6 — Optional: extract one service (steps 49–54)

Do this **only if** target job ads mention microservices.

### Step 49 — Contracts first

Create `libs/contracts/events/ordering.order.placed.schema.json` + OpenAPI for the two services
touched. **Prove it:** a CI check fails if a required field is removed.

### Step 50 — Strangler plan

Write `docs/adr/0014-extract-notifications.md`: route → shadow → 10 % → 100 % → delete old path,
with rollback at each step.
**Prove it:** the plan names the flag, the comparison metric, the tolerance, and the rollback command.

### Step 51 — Extract `notifications`

Move the slice into `services/notifications` (skeleton already exists). Same tests must move too.
**Prove it:** monolith no longer imports it; events still delivered.

### Step 52 — Shadow comparison

Run both paths, compare outputs, log the diff rate.
**Prove it:** diff rate < tolerance for 24 h of local load.

### Step 53 — Cut over + delete old path

**Prove it:** delete the old module in the same PR; the repo has exactly one implementation.

### Step 54 — Gate

Contract tests + e2e green, service down → degraded feature, not an outage.
Tag `stage-06-extraction`.

______________________________________________________________________

## Stage 7 — Then what?

Stop building. `docs/08-architect-track.md` is your post-hire track; `docs/07` is what you will be
expected to operate. Keep shipping small things weekly while applying.

______________________________________________________________________

## Appendix A — Copy-paste command reference

```bash
pnpm install                       # workspace deps
pnpm infra:up / infra:down / infra:logs
pnpm verify                        # lint + typecheck + unit + arch (run before every PR)
pnpm --filter @atlas/service-ordering build
pnpm --filter @atlas/service-ordering test
pnpm --filter @atlas/service-ordering test:integration
docker compose -f infra/local/docker-compose.yml exec postgres psql -U atlas -d atlas
curl -i localhost:3000/health/ready
curl -i localhost:3000/metrics
open http://localhost:16686        # traces
open http://localhost:3001         # grafana
open http://localhost:8025         # mailhog
```

## Appendix B — Symptom → cause → step

| Symptom                           | Most likely cause                          | Fix at step            |
| --------------------------------- | ------------------------------------------ | ---------------------- |
| `Cannot find module '@atlas/…'`   | dependency not built / not in package.json | 5, then `pnpm install` |
| `Nest can't resolve dependencies` | provider not exported / wrong module       | 17                     |
| Validation not applied            | pipe not global or DTO lacks decorators    | 9                      |
| 200 with error object             | catch-all interceptor                      | 9                      |
| Port already in use               | infra still running from before            | 3                      |
| DB connection refused             | wrong port mapping (5433 vs 5432)          | 3                      |
| Tests pass locally, fail in CI    | timezone, clock, ordering assumptions      | 7 (fake clock), 19     |
| Duplicate emails/orders           | no idempotency / in-memory dedupe          | 33, 38                 |
| Lost events on deploy             | ack before work, no drain                  | 36                     |
| p99 high, CPU low                 | pool exhaustion or lock contention         | 45, 46                 |

## Appendix C — Progress checklist (copy into your journal)

```
[ ] 1 toolchain     [ ] 9 pipe/filter/health   [ ] 17 wire module       [ ] 25 ABAC rule
[ ] 2 pnpm install  [ ]10 stage-1 gate         [ ] 18 controller        [ ] 26 leak suite
[ ] 3 infra up      [ ]11 ADR orm              [ ] 19 N+1 guard         [ ] 27 audit log
[ ] 4 lint/test     [ ]12 migrations           [ ] 20 stage-2 gate      [ ] 28 redaction
[ ] 5 tsc build     [ ]13 unit of work         [ ] 21 tenant ctx        [ ] 29 threat model
[ ] 6 Money         [ ]14 repository adapter   [ ] 22 authN             [ ] 30 stage-3 gate
[ ] 7 Clock/Ids     [ ]15 order invariants     [ ] 23 deny-by-default   [ ] 31 outbox
[ ] 8 main+config   [ ]16 place-order use-case [ ] 24 RBAC matrix       [ ] 32 relay … 40 gate
                                                                         [ ] 41–48 observability
```
