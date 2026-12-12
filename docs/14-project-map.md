# 14 — Project map: what everything is, and why it exists

Inventory of the repo as it stands. For every folder/file: **what it is → why it exists → your first
action**. If a thing is not in this file, it should not be in the repo.

Legend: `[you]` = you write the body · `[stub]` = skeleton/comment only · `[cfg]` = config, mostly done ·
`[doc]` = documentation · `[dir]` = empty container

______________________________________________________________________

# 1. Root

| Path                          | What                                                                             | Why                                                       | Your first action                            |
| ----------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------- | -------------------------------------------- |
| `README.md` `[doc]`           | Entry point: goal, map, doc index, DoD                                           | One screen that tells a stranger what this is             | Read, then read `docs/01`                    |
| `package.json` `[cfg]`        | Workspace root: scripts (`verify`, `infra:up`, `test`), turbo/typescript devDeps | One command set for the whole repo, identical to CI       | `pnpm install` (docs/13 step 2)              |
| `pnpm-workspace.yaml` `[cfg]` | Globs `apps/* services/* libs/* tooling/*`                                       | Every package is a workspace member without manual wiring | add a package → it is picked up              |
| `turbo.json` `[cfg]`          | Task graph: build → typecheck → test, caching                                    | Build order comes from dependencies, not memory           | nothing until step 5                         |
| `.nvmrc` `[cfg]`              | Node 20.11.0                                                                     | One runtime for all machines and CI                       | keep in sync with `engines`                  |
| `.gitignore` `[cfg]`          | ignores node_modules, dist, .env, coverage, .turbo                               | Keeps secrets/build noise out of git                      | verify `.env` is ignored before first commit |
| `.editorconfig` `[cfg]`       | LF, 2 spaces, final newline                                                      | Ends whitespace diffs forever                             | —                                            |

______________________________________________________________________

# 2. `apps/` — runnable processes (no business rules)

An **app** is something with a `main` and an image. If it starts, it is in `apps/`. Business rules never
live here; they live in a module inside the monolith or a service.

| App                 | What it is                                                                 | Why it exists                                                                                           | Stage | First action                                                                                                    |
| ------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ----- | --------------------------------------------------------------------------------------------------------------- |
| `atlas-monolith/`   | **The product** stages 1–5: all bounded contexts as modules in one process | You cannot find a seam you have never felt. One process = cheap transactions, one deploy, fast feedback | 1     | `[you]` write `src/main.ts` (checklist inside), then `app.module.ts`, then the health module — docs/13 step 8–9 |
| `api-gateway/`      | Edge: routing, authN at the door, tenant resolution, rate limit            | The only place allowed to know about all services; keeps auth out of every service                      | 5     | Keep empty until extraction. When active: routing table + tenant resolution + quotas                            |
| `bff-web/`          | Backend-for-frontend for buyers: composes screens                          | UI shape changes faster than domain models; a BFF absorbs that churn                                    | 5     | Design 1 screen (order list) as a composition of 2 calls                                                        |
| `bff-admin/`        | BFF for tenant admins/support                                              | Internal tools need different aggregation + every call audited                                          | 5     | Decide which admin actions must be audited (all of them)                                                        |
| `worker-scheduler/` | Singleton background driver: outbox relay, cron, DLQ replay                | Cron inside every API replica runs N times; relays/drains need a single leader                          | 4     | `[you]` write the relay (docs/13 step 32)                                                                       |
| `cli/`              | Ops CLI: `replay`, `requeue`, `seed`, tenant export/delete                 | Every manual fix must be a repeatable command with `--yes`, not a psql session                          | 4     | `[you]` implement `replay` with a machine-readable summary                                                      |

Each app contains: `src/main.ts` `[you, comment checklist]`, `src/app.module.ts` `[stub]`,
`src/config/` `[dir]`, `src/bootstrap/` `[dir]`, `test/unit/` `[dir]`, `Dockerfile` `[cfg]`,
`.env.example` `[cfg]`, `README.md` `[doc]`, `package.json`/`tsconfig.json` `[cfg]`.

**Why no code in main.ts:** the bootstrap is where your operating decisions live (fail-fast config,
telemetry before app, drain on SIGTERM). Filling it from a tutorial deletes the lesson.

______________________________________________________________________

# 3. `services/` — bounded contexts (one writer per table)

Same eight services the blueprint defines. They exist as skeletons **now** as a reminder of the cost,
not as an invitation to build them: until stage 5 only `ordering`'s code is used, and it is used
*inside the monolith* first.

Each service has the identical shape:

```
package.json  tsconfig.json  Dockerfile  .env.example  README.md   [cfg/doc]
src/main.ts               [you]     bootstrap checklist
src/app.module.ts         [stub]    wiring TODO list per capability
src/config/env.schema.ts  [you]     env validation + typed access
src/modules/<cap>/<cap>.module.ts   [stub]  Nest module skeleton
src/modules/<cap>/{api,application,domain,infrastructure}/  [dir]  layers
src/modules/<cap>/README.md         [doc]   layer rules + invariants to write
src/bootstrap/ src/shared/ migrations/ test/unit/ test/integration/  [dir]
```

### Service by service

| Service         | Bounded context             | Owns (single writer)                                                 | Publishes                                                   | Consumes                                            | SLO                                      | Stage | Start with                                                                                  |
| --------------- | --------------------------- | -------------------------------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------- | ---------------------------------------- | ----- | ------------------------------------------------------------------------------------------- |
| `identity`      | Identity & Access           | member, credential, role, permission, session                        | `member.invited`, `session.created`, `role.changed`         | `tenant.created/suspended`                          | login p99 ≤ 300 ms · verify ≤ 10 ms      | 3     | argon2id + JWT/JWKS + deny-by-default guard (docs/13 §21–23)                                |
| `tenancy`       | Tenancy & Billing           | tenant, workspace, subscription, plan, quota counter, tenant invoice | `tenant.created`, `quota.exceeded`, `subscription.changed`  | `payment.captured`                                  | quota check p99 ≤ 20 ms                  | 3     | tenant lifecycle + quota counter (the isolation exam)                                       |
| `catalog`       | Catalog                     | product, sku, price window, category                                 | `product.published`, `price.changed`, `product.archived`    | `inventory.stock.depleted`                          | list p99 ≤ 150 ms                        | 2     | product read path + price windows; first cache-aside                                        |
| `ordering`      | Ordering                    | cart, order, order line, status, return request                      | `order.placed`, `order.cancelled`, `order.return_requested` | `payment.*`, `stock.reserved`, `shipment.delivered` | PlaceOrder p99 ≤ 800 ms                  | 1     | **the reference skeleton**: read its README, then docs/13 §11–20                            |
| `payments`      | Payments                    | payment intent, attempt, capture, refund, reconciliation             | `payment.authorized/captured/failed`, `refund.completed`    | `order.placed`, `order.cancelled`                   | authorize p99 ≤ 1.5 s · webhook ≤ 100 ms | 4     | idempotent capture + reconciliation job (money never guesses)                               |
| `notifications` | Notifications               | template, preference, suppression list, delivery attempt             | `message.delivered`, `message.bounced`                      | almost every event                                  | event → first attempt p99 ≤ 60 s         | 4     | fan-out with dedupe per (event, recipient, channel) — also the recommended first extraction |
| `analytics`     | Analytics & Experimentation | read models, metric rollups, experiment assignments                  | `experiment.exposure`                                       | all events (read-only)                              | projection lag p99 ≤ 5 min               | 6     | one projection table + lag metric; never a write authority                                  |
| `audit`         | Audit & Compliance          | audit entry (append-only, hash-chained), retention, erasure requests | `entry.recorded`, `erasure.completed`                       | all events + auth outcomes                          | write p99 ≤ 50 ms                        | 4     | hash chain + "no update/delete API" test                                                    |

**Rules that apply to all eight (non-negotiable):**

1. One writer per table. No cross-service joins — use a read model.
1. Cross-context communication: sync command/query ≤ 2 hops with timeouts, or an event.
1. Every event carries `eventId, occurredAt, correlationId, causationId, tenantId, schemaVersion`.
1. Publish via outbox only. Consume with dedupe on `eventId` only.
1. `domain/` has zero npm imports. `api/` has zero business rules. `infrastructure/` makes zero decisions.

### Capabilities inside each service (where you actually work)

| Service       | Capabilities                         | Covered in  |
| ------------- | ------------------------------------ | ----------- |
| identity      | `members`, `sessions`                | docs/13 §22 |
| tenancy       | `tenants`, `subscriptions`, `quotas` | §24         |
| catalog       | `products`, `pricing`                | §12–14      |
| ordering      | `orders`, `carts`, `returns`         | §11–20      |
| payments      | `payments`, `refunds`                | §38 + saga  |
| notifications | `templates`, `deliveries`            | §33–34      |
| analytics     | `projections`, `experiments`         | stage 6     |
| audit         | `entries`, `retention`               | §27         |

______________________________________________________________________

# 4. `libs/` — shared code (domain-free by law)

A lib exists only when **≥ 2 deployables** need the same technical capability, or when the thing is a
cross-service contract. Every lib: `package.json` (package `@atlas/<name>`), `tsconfig.json`,
`src/index.ts` `[stub — only public surface]`, `README.md` `[doc: rules + TODO list]`.

| Lib                      | What                                                                                         | Why it exists                                                                                      | Stage | Start with                                                     |
| ------------------------ | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ----- | -------------------------------------------------------------- |
| `contracts`              | OpenAPI + event JSON Schemas + generated types/clients                                       | The only legal cross-service wire format; reviewable and versionable **before** code               | 5     | one event schema + CI breaking-change check (docs/13 §49)      |
| `shared-kernel`          | `Money`, `Currency`, ids, `Result`, `Clock`, `IdGenerator`, `DomainError` (< 10 types)       | Concepts every context truly shares; without it, five money implementations appear                 | 1     | `Money` first (docs/13 §6) — the single best-starting exercise |
| `platform-config`        | env → validated typed config; the **only** place reading `process.env`                       | Fail-fast boot; no scattered magic strings; secrets never defaulted                                | 1     | schema + typed accessor (docs/13 §8)                           |
| `platform-logging`       | pino: JSON, request/correlation id, tenant id, PII redaction                                 | Debuggable at 3 a.m.; redaction by construction, not by discipline                                 | 1     | redaction paths + a "no PII in logs" test (§9, §28)            |
| `platform-telemetry`     | OTel init, span helpers, metric registry, W3C propagation                                    | You cannot debug a distributed failure with logs alone; vendor-neutral on purpose                  | 5     | init before app creation + DB/broker spans (§41)               |
| `platform-postgres`      | pool, unit-of-work (transaction boundary), outbox table adapter, migration glue              | One place decides transaction semantics; use-case owns the tx, repo never does                     | 2     | `withTransaction` + rollback test (§13)                        |
| `platform-redis`         | cache-aside, distributed lock with fencing token, rate-limit primitives, idempotency store   | Caching correctness (tenant in key, TTL jitter, singleflight) is too easy to get wrong per service | 5     | cache-aside helper + stampede test                             |
| `platform-messaging`     | envelope, publisher (via outbox), consumer base (ack-after-work, dedupe, DLQ), outbox writer | Async correctness lives in exactly one implementation, tested once                                 | 4     | outbox writer (§31) then consumer base (§33)                   |
| `platform-http`          | outbound client: timeout, bounded retry+jitter, circuit breaker, problem+json helpers        | A client without a timeout is an outage waiting for a slow dependency                              | 4     | "no client without timeout" test (§37)                         |
| `platform-resilience`    | backoff+jitter, breaker, bulkhead, timeout wrapper (shared math)                             | Retry math duplicated per service becomes retry storms                                             | 4     | jitter bounds test                                             |
| `platform-feature-flags` | flags + experiment assignment: per tenant, percentage, deterministic hash, kill switch       | Rollout and kill-switch are operational requirements, not sugar                                    | 5     | deterministic assignment test                                  |
| `platform-testing`       | builders/factories, fake clock & ids, Testcontainers helpers, fixture server                 | Deterministic tests; no flaky clock; one-line container setup                                      | 1     | fake clock + order builder (needed by §15)                     |

**Why this split and not one `libs/common`:** a single common lib becomes a god object that everything
imports and nothing dares to change. Separate packages make the dependency graph visible and deletion safe.

______________________________________________________________________

# 5. `infra/` — how it runs

| Path                                              | What                                                                                                                                | Why                                                                                                          | Stage | First action                                        |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ----- | --------------------------------------------------- |
| `local/docker-compose.yml` `[cfg]`                | postgres:5433, redis:6380, rabbitmq:5672/15672, jaeger:16686, grafana:3001, prometheus:9090, mailhog:8025, otel-collector:4317/4318 | One command to a full environment; non-default ports so you notice when a service connects to the *wrong* DB | 1     | `pnpm infra:up` (§3)                                |
| `local/otel-collector.yaml` `[cfg]`               | OTLP in → jaeger + debug                                                                                                            | Traces must be visible locally or you will not add them                                                      | 5     | send one span (§41)                                 |
| `local/prometheus.yml` `[cfg]`                    | scrape config (target TODO)                                                                                                         | Metrics need a place to land before stage 6                                                                  | 5     | wire the /metrics target (§39)                      |
| `local/.env.example` `[cfg]`                      | compose credentials                                                                                                                 | No secrets in git, ever                                                                                      | 1     | copy to `.env`                                      |
| `docker/service.Dockerfile.tpl` `[cfg]`           | deps → build → distroless non-root, source-mapped                                                                                   | One template = no special snowflake images; small, non-root, graceful                                        | 1     | build the monolith (§8)                             |
| `k8s/*.yaml` `[cfg, placeholders]`                | deployment (probes, preStop, securityContext, limits), service, hpa, pdb, networkpolicy (default deny), ingress                     | Correct lifecycle (readiness before SIGTERM) is the difference between a deploy and an outage                | 5     | replace `__SERVICE__` and dry-run                   |
| `helm/atlas-service/` `[cfg]`                     | one chart: Chart.yaml, values.yaml, deployment+service templates, helpers                                                           | Differences live in values, never in templates — otherwise ten charts drift apart                            | 5     | `helm template` renders, then diff two services     |
| `terraform/{versions,variables,main}.tf` `[stub]` | remote state, vars (env, db class, max_connections, kms), commented module plan                                                     | Infra as code only after you have capacity numbers (stage 7)                                                 | 7     | write the network module, prove plan is clean twice |
| `README.md` `[doc]`                               | rules per folder + stage table                                                                                                      | Keeps infra honest (staging differs in size, not shape)                                                      | —     | read once                                           |

**Why not Kubernetes on day one:** you would debug YAML instead of transactions. Compose until the
Dockerfile and probes are right; then the same knowledge transfers.

______________________________________________________________________

# 6. `tooling/`, `tests/`, `ops/`, `docs/`

| Path                                               | What                                                                       | Why                                                   | First action                      |
| -------------------------------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------- | --------------------------------- |
| `tooling/tsconfig/{base,service,lib}.json` `[cfg]` | strict TS (noUncheckedIndexedAccess, exactOptionalPropertyTypes), NodeNext | Language-level safety nets; cheap and permanent       | keep 0 suppressions               |
| `tooling/eslint-config/index.js` `[stub]`          | preset to fill: no-explicit-any, no-cycle, per-folder import bans          | **The architecture is only real if lint enforces it** | fill the 5 rules in the file (§4) |
| `tooling/scripts/verify.sh` `[stub]`               | one command used by you and CI                                             | "Works on my machine" is a naming problem             | implement it                      |
| `tooling/generators/` `[dir]`                      | scaffolds: new service, module, event, ADR                                 | Paved road: the fast path is the right path (stage 8) | later                             |
| \`tests/e2e                                        | contract                                                                   | load                                                  | chaos                             |
| \`ops/slo                                          | dashboards                                                                 | alerting                                              | oncall` `[dir]\`                  |
| `docs/runbooks/` `[dir]`                           | per-alert: symptom → check → mitigate → escalate                           | Written before the alert fires                        | `ordering.md` (§47)               |
| `docs/journal/` `[dir]`                            | your log: what broke, exact error, fix, number                             | Interview material and future-you's debugging notes   | first entry at §3                 |
| `docs/reviews/` `[dir]`                            | your own review notes                                                      | Reviewing is a separate skill from writing            | after first big PR                |
| `docs/security/` `[dir]`                           | threat model, data classification                                          | Security is a document + a test, not a vibe           | §29                               |
| `docs/adr/` `[doc]`                                | `0000-template.md` + backlog of 22 decisions                               | Decisions outlive code; ADRs are reviewed like code   | ADR-0003 at step 11               |

______________________________________________________________________

# 7. Documentation index (what to read when)

| File                                 | Read it when                                               |
| ------------------------------------ | ---------------------------------------------------------- |
| `docs/01-learning-path.md`           | Start of each stage — goals, exit criteria, pitfalls       |
| `docs/02-domain-blueprint.md`        | Before designing any module — language, aggregates, events |
| `docs/03-repo-architecture.md`       | "Where does this file go?"                                 |
| `docs/04-nestjs-layering-rules.md`   | Before writing a controller/use-case/entity                |
| `docs/05-practices.md`               | Before every PR/commit, and before starting a feature      |
| `docs/06-pitfalls.md`                | Before a stage and immediately after any bug               |
| `docs/07-platform-infrastructure.md` | When wiring runtime, CI, observability, security           |
| `docs/08-architect-track.md`         | Stage 7+ / senior interviews                               |
| `docs/10-why-this-architecture.md`   | When you doubt a choice, or to defend one                  |
| `docs/11-job-plan.md`                | Every Sunday (tracker) and from week 9 (applications)      |
| `docs/12-interview-questions.md`     | After each stage — self-test with probes                   |
| `docs/13-hands-on-steps.md`          | **Whenever you sit down to work** — numbered steps 1…54    |
| `docs/14-project-map.md`             | This file — when you forgot what something is for          |

______________________________________________________________________

# 8. Dependency direction (the one diagram to remember)

```
apps/*            (processes: bootstrap, wiring)
   ↓
modules/<cap>/api → application → domain
                        ↑
                 infrastructure (adapters)
   ↓ (only via)
libs/contracts, libs/shared-kernel, libs/platform-*
```

Forbidden, always: `domain → anything outside domain`, `api → infrastructure`, `module A → module B's domain/infrastructure`, `any → apps/`, `service → another service's DB`.

______________________________________________________________________

# 9. Maintenance rule

Update this file in the **same PR** that adds, moves or deletes a folder/package.
A stale map is worse than no map: it makes people trust the wrong thing.
