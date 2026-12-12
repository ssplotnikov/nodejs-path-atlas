# 01 — Learning path: beginner → architect

Nine stages. Each stage: **goal → topics → deliverable → exit criteria → pitfalls → reading**.
Timebox is a suggestion for ~8–10 h/week of focused work.

Golden rule: *one stage = one branch = one tag = one ADR set.* Never skip the exit criteria.

______________________________________________________________________

## Stage 0 — Foundations that actually bite later

**Goal:** be fluent in TypeScript *and* the Node runtime model before touching a framework.

**Topics**

- TS: strict mode, structural typing, `unknown` vs `any`, discriminated unions, generics with
  constraints, `satisfies`, declaration merging, module resolution (NodeNext vs bundler).
- Node: event loop phases, microtask vs macrotask, libuv thread pool, backpressure on streams,
  `AbortSignal`, unhandled rejections, `process.exit` semantics, memory/heap snapshots.
- Tooling: pnpm workspaces, Turborepo (or Nx) task graph + cache, ESLint flat config, Prettier,
  Vitest/Jest, tsx/ts-node, `engines`, `.nvmrc`.
- HTTP fundamentals: idempotency, status semantics, ETag/conditional requests, pagination styles,
  RFC 7807 problem+json.

**Deliverable:** a tiny workspace with 2 packages linked by workspace protocol, one shared
tsconfig base, one lint preset, one test runner, and a build cache that provably skips work.

**Exit criteria**

- [ ] Can explain what runs between `await` boundaries and why `for` + `await` is slow.
- [ ] `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` on; zero suppressions.
- [ ] CI runs lint + typecheck + tests in under 2 minutes with cache hit.

**Pitfalls**

- `ts-node` in production (slow, no source maps) — build first, run compiled.
- Dual ESM/CJS confusion in a monorepo — pick one module system and enforce it.
- `any` at boundaries (JSON.parse, req.body) that silently becomes the whole codebase.

______________________________________________________________________

## Stage 1 — NestJS core & the modular monolith

**Goal:** one deployable app, correctly split into feature modules. **This is where 90 % of
NestJS projects die**, because they start with `controllers/`, `services/` folders.

**Topics**

- Modules, providers, DI container, injection scopes (singleton/request/transient), custom providers.
- Controllers, pipes, guards, interceptors, exception filters — the request lifecycle in order.
- Config: `@nestjs/config` with validated schema (zod/joi), typed accessor, no `process.env` in code.
- Validation: `class-validator` DTOs, `transform: true`, whitelist + forbidNonWhitelisted,
  and the difference between *transport DTO* and *domain input*.
- Error model: one `ProblemDetails` filter, domain errors mapped to HTTP at the edge only.
- Logging: pino (not winston) + request id + correlation id, JSON in prod.
- OpenAPI generated from decorators, checked in CI (breaking change detection later).

**Deliverable:** `apps/atlas-monolith` exposing catalog + orders + a health/readiness controller,
three feature modules, one global filter, one global validation pipe, one config module,
zero business logic in controllers.

**Exit criteria**

- [ ] Every folder under `src/modules/` is a business capability, not a technical layer.
- [ ] A new developer can add "cancel order" by touching exactly 4 files (controller, use-case,
  domain method, repository port) and nothing else.
- [ ] No `@Injectable()` class is imported by a file outside its module except its public port.

**Pitfalls**

- **Circular module imports** → `forwardRef` everywhere → the design is wrong, not the DI.
- Business logic in controllers (unmockable, untestable, duplicated by the next endpoint).
- `request`-scoped providers used everywhere: every injection becomes per-request, memory + perf hit.
- Global interceptors that swallow errors ("catch everything and return 200").
- `ValidationPipe` without `whitelist` → mass assignment vulnerabilities.

______________________________________________________________________

## Stage 2 — Persistence, transactions, and tactical DDD

**Goal:** give the domain a memory without leaking the ORM into the domain.

**Topics**

- Postgres basics worth knowing cold: indexes (B-tree vs GIN), `EXPLAIN ANALYZE`, isolation levels,
  `SELECT ... FOR UPDATE`, deadlocks, connection pooling math (pool size vs app instances).
- Prisma vs TypeORM vs Kysely/Drizzle: migration strategy, raw escape hatch, N+1 behaviour,
  transaction API, how each one lies to you about lazy loading.
- Repository pattern *as a port*: domain defines the interface, infrastructure implements it,
  mappers convert persistence rows ↔ domain entities.
- Unit of Work + transactional boundaries: transaction per use-case, never per repository call.
- Optimistic concurrency (`version` column) vs pessimistic locks; outbox table in the same tx.
- Migrations: forward-only, expand/contract for zero-downtime, never edit an applied migration.
- Testcontainers for integration tests against real Postgres.

**Deliverable:** Postgres schema for Catalog + Orders, migrations, repository ports + adapters,
one use-case executed in a single transaction with optimistic locking, 10 integration tests on
Testcontainers, `EXPLAIN` output pasted into `docs/journal` for the three hottest queries.

**Exit criteria**

- [ ] Domain layer imports nothing from ORM, Nest, or HTTP.
- [ ] Domain entities are constructed only in valid states (no setters that break invariants).
- [ ] Killing the DB mid-request returns 503 with a retry hint, not a stack trace.
- [ ] N+1 found by your own test, not by a user.

**Pitfalls**

- Anemic entities + a 900-line "service" — DDD theatre with none of the benefit.
- Mapping ORM entity = domain entity (1:1) → schema change forces domain change forever.
- `synchronize: true` anywhere near a real environment.
- Money as `number`/float. Use integer minor units + currency, always.
- Transactions spanning HTTP calls / Kafka publishes → distributed lock-up and duplicates.

______________________________________________________________________

## Stage 3 — Identity, tenancy, authorization

**Goal:** multi-tenant security that an auditor would accept.

**Topics**

- AuthN: OIDC/OAuth2 flows, JWT vs opaque sessions, access/refresh rotation, key rotation (JWKS),
  service-to-service auth (mTLS or client credentials), password hashing (argon2id).
- AuthZ: RBAC → ABAC/ReBAC (policy-as-code: CASL or OPA). Policies live in one place, evaluated
  in a guard + enforced in the use-case (defence in depth).
- Multi-tenancy models: shared schema + `tenant_id` (cheap, risky), schema-per-tenant, DB-per-tenant.
  Choose shared-schema for Atlas but make tenant isolation *structural*: tenant resolved from token,
  injected into a request context, applied by a repository-level guard, verified by a test that
  proves cross-tenant reads return 404.
- Secrets: no secrets in repo/env files in prod; Vault/AWS Secrets Manager; short-lived credentials.
- Security hygiene: Helmet, CORS allowlist, rate limiting, body size limits, SSRF/XXE/SQLi surface,
  dependency scanning, `npm audit` in CI, Dependabot/Renovate policy.
- Audit: append-only event log per tenant, PII redaction in logs.

**Deliverable:** login + refresh, JWKS-verifying guard, tenant context, RBAC with 4 roles and
permission map, one ABAC rule (owner-or-admin), audit events for authN/authZ failures,
cross-tenant leakage test in CI (must fail loudly if broken).

**Exit criteria**

- [ ] Removing a guard from a controller makes a test fail (guards are not the only check).
- [ ] Token in logs / PII in logs: impossible by construction (redaction test).
- [ ] Every 4xx/5xx path has a stable machine-readable error code.
- [ ] Threat model document (`docs/security/threat-model.md`) lists top 8 risks + mitigation.

**Pitfalls**

- Storing JWT in localStorage; no `aud`/`iss`/`exp` validation; algorithm confusion (`alg: none`).
- Trusting `tenantId` from the request body/query instead of the token.
- Authorization inside the controller only, then a worker path bypasses it entirely.
- Roles hardcoded as `if (user.role === 'admin')` sprinkled across 40 files.

______________________________________________________________________

## Stage 4 — Async work, messaging, resilience

**Goal:** decouple the request path from everything slow or unreliable.

**Topics**

- Patterns: outbox, inbox/dedupe, saga (orchestration vs choreography), idempotent consumers,
  at-least-once → exactly-once *effect*, DLQ + replay, poison messages.
- Broker choice: Redis Streams or RabbitMQ for stage 4; Kafka when ordering/replay/throughput
  matter (stage 5). Know delivery semantics, partitioning keys, consumer groups, ordering guarantees.
- Scheduling: `@nestjs/schedule` for simple cron, separate scheduler app + distributed lock for
  real jobs (never run cron inside every replica).
- Resilience: timeouts everywhere, bounded retries with jitter and a retry budget, circuit breaker
  (opossum), bulkheads, graceful shutdown (`app.enableShutdownHooks`, drain readiness first).
- Backpressure: queue depth metrics, consumer concurrency tuning, `prefetch`.
- Non-idempotent HTTP endpoints → idempotency keys with a stored request fingerprint.

**Deliverable:** `order.placed` → outbox → consumer that creates a fulfillment task; consumer is
idempotent (replayed 5× = one task), DLQ with a replay CLI in `apps/cli`, graceful shutdown proven
by `kill -SIGTERM` during a load test with zero lost accepted requests.

**Exit criteria**

- [ ] Duplicate delivery of any event is harmless (test proves it).
- [ ] Every outbound I/O has an explicit timeout; no default-infinite client.
- [ ] Replay of a DLQ message after a fix works without a code deploy.
- [ ] Queue depth / lag is a metric with an alert.

**Pitfalls**

- Publishing to the broker *before* committing the DB transaction (ghost or lost events).
- Retry storms: no jitter, no cap, retrying non-retryable 4xx forever.
- Consumer with in-memory dedupe → broken on restart / multi-replica.
- SIGTERM ignored → half-processed messages at every deploy.

______________________________________________________________________

## Stage 5 — From monolith to bounded-context services

**Goal:** split for *organizational* reasons, having proven the seams inside the monolith.

**Topics**

- Seam identification: which modules already communicate only through ports/events? Those extract
  cleanly. Everything else is a distributed monolith waiting to happen.
- Contracts first: OpenAPI for sync, AsyncAPI/JSON Schema for events, versioning rules
  (additive = minor; removing/renaming = major + dual-write window).
- Consumer-driven contract tests (Pact) between services; schema registry validation in CI.
- Data ownership: one writer per table; no cross-service joins; read models / CQRS projections.
- Reliability: timeouts + retries + circuit breakers + fallback on every remote call; saga
  compensation for the money path; idempotency on all commands.
- Platform: Dockerfiles (multi-stage, distroless, non-root), docker compose for local, K8s manifests
  per service, HPA on CPU + queue lag, PDBs, resource requests/limits, PodDisruptionBudget.
- Deployment topology: gateway owns routing/authN edge; BFFs own UI composition; services never
  call the gateway internally.

**Deliverable:** extract one service (recommended: `notifications`, lowest risk, or `identity` if
brave) from the monolith with zero downtime (strangler pattern: route → shadow → cut over),
contract tests green, both versions deployed, rollback rehearsed.

**Exit criteria**

- [ ] Strangler rollout documented step by step and executed (not theorised).
- [ ] Breaking an event schema fails CI before deploy.
- [ ] Service can be restarted/downed without breaking the monolith beyond degraded features.
- [ ] One service = one team-sized README: purpose, SLOs, runbook, owner, on-call.

**Pitfalls**

- Extracting by technical layer ("a service for all database access") — classic distributed monolith.
- Shared database between services — the seam is fake, coupling is just hidden.
- Chatty synchronous chains (A→B→C→D on one request) — p99 explodes, one outage = all outages.
- Distributed transactions 2PC dreams; use sagas with compensations and accept eventual consistency.
- No schema versioning → every deploy is a coordinated release.

______________________________________________________________________

## Stage 6 — Observability, performance, SLOs

**Goal:** be able to answer "is it broken, why, and who cares" without SSH.

**Topics**

- Three pillars + one: logs (structured, correlation id, sampling), metrics (RED/USE, histograms not
  averages), traces (OpenTelemetry, context propagation across HTTP and broker, span attributes),
  and *profiles* (continuous profiling / heap snapshots).
- SLOs: SLI definition, error budget, burn-rate alerts (multi-window), p99 vs p99.9 trade-offs.
- Dashboards as code, runbooks per alert, alert fatigue as a bug.
- Perf: k6 autocannon load tests per stage, connection pool exhaustion, event loop lag metric,
  memory leak hunting (clinic, `--inspect`), slow query log, cache strategy (cache-aside,
  stampede protection, TTL jitter, invalidation on write).
- Cost awareness: log volume, cardinality, over-provisioned replicas.

**Deliverable:** `ops/slo/*.yaml` for 3 user journeys, Grafana dashboards-as-code, OTel tracing
through gateway → service → Postgres → broker → consumer, load test report with p50/p95/p99,
one real bottleneck found by a trace and fixed with a before/after number.

**Exit criteria**

- [ ] From an alert you can reach the failing span in < 2 clicks.
- [ ] Load test at 3× expected peak passes SLO; failure mode at 5× is documented and graceful.
- [ ] Alert that fires on a synthetic outage within 2 minutes.
- [ ] No unbounded label/tag cardinality (tenant id is *not* a metric label).

**Pitfalls**

- Logging every request body → cost and PII disaster.
- Tracing without sampling → collector overload and dropped spans.
- Averages hiding p99 pain ("average is 40 ms, 1 % of users wait 9 s").
- Metrics named after the fix instead of the symptom; nobody knows what to do with them.

______________________________________________________________________

## Stage 7 — Data at scale, consistency, and platform economics

**Goal:** think in years, not sprints.

**Topics**

- Analytics path: CDC (Debezium) → lake/warehouse, event schema governance, PII lineage.
- Search/read models: OpenSearch or Postgres FTS views, projection rebuild procedures.
- Caching tiers: CDN → gateway → service → DB; invalidation contracts; cache as a correctness risk.
- Partitioning/sharding, archival/retention, GDPR delete vs append-only audit (crypto-shredding).
- Multi-region: active-passive vs active-active, read replicas and read-your-writes, failover drills,
  RPO/RTO definitions.
- Platform economics: cost per request, per tenant; right-sizing; reserved vs spot; unit economics doc.
- Evolution patterns: strangler fig, branch by abstraction, expand/contract schema, feature flags as
  migration tooling, deprecation policy with dates.

**Deliverable:** capacity model (traffic → pods → DB → cost) for 1×/10×/100× with the first
bottleneck named, plus a written migration plan for one breaking change with 3 phases and rollback.

**Exit criteria**

- [ ] Can state RPO/RTO and defend them with the current design.
- [ ] A tenant can be deleted end-to-end (including backups/analytics) with an auditable trail.
- [ ] Cost per 1k orders computed from real numbers.

**Pitfalls**

- Copying "web-scale" patterns into a 10k-tenant product with one DB; complexity with no payoff.
- Cross-region active-active for state that cannot tolerate conflict resolution.
- Analytics reading the OLTP primary and then being blamed for slowness.

______________________________________________________________________

## Stage 8 — Architect: decisions, governance, influence

**Goal:** stop writing the hard code, start making the hard choices legible.

**Topics**

- NFRs as engineering constraints: latency budget per hop, availability math (99.9 % = 43 min/month),
  consistency vs availability, blast radius, tenancy isolation.
- Decision records, RFC process, "disagree and commit", written narrative reviews (6-pager style),
  working-backwards PR/FAQ before building, one-way vs two-way doors.
- Architecture governance: reference blueprints, golden path / paved road template, fitness
  functions (lint rules, dependency-cruiser, contract tests) that keep the architecture honest.
- Team topologies: stream-aligned teams own BCs; platform team owns libs/infra; complicates
  ownership = split the service.
- Engineering standards: operability reviews, pre-mortems, COE (correction of error) docs,
  design reviews, tech radar, deprecation lifecycle.
- Build-vs-buy, vendor risk, licensing, total cost of ownership; security review gates.
- Mentoring: how to reject a design without rejecting a person; review up and down.

**Deliverable (portfolio-grade)**

1. `docs/blueprint.md` — target architecture + context map + deployment topology.
1. 5 ADRs covering the choices you actually paid for (sync vs async, tenancy, ORM, broker, split).
1. RFC + review comments for a change you did *not* author.
1. One COE: an incident you caused, 5-whys to a systemic fix.
1. `ops/oncall` playbook a new joiner can follow at 3 a.m.

**Exit criteria**

- [ ] Can defend every ADR against a hostile reviewer with numbers, not taste.
- [ ] Can name the first three things that break at 10× and the cost of each fix.
- [ ] Someone else shipped a feature through your paved road without asking you a question.

**Pitfalls**

- Architecture astronautics: abstractions for problems nobody has.
- Governance as gatekeeping (blocks delivery) instead of paved roads (makes the right thing easy).
- Ignoring the org: a boundary that fights the team structure will lose, every time.

______________________________________________________________________

## Stage map at a glance

| Stage | Core skill                  | Output artefact           | Main risk you learn to see                |
| ----- | --------------------------- | ------------------------- | ----------------------------------------- |
| 0     | TS + runtime + tooling      | workspace skeleton        | language lying at boundaries              |
| 1     | Nest core, modular monolith | `apps/atlas-monolith`     | layer-first folders, logic in controllers |
| 2     | persistence + DDD           | schema, ports, tx         | ORM leaking into domain                   |
| 3     | authN/authZ/tenancy         | guards, policies, audit   | tenant leakage, PII leaks                 |
| 4     | async + resilience          | outbox, DLQ, idempotency  | lost/duplicated events, retry storms      |
| 5     | decomposition               | 1 extracted service       | distributed monolith                      |
| 6     | observability + perf        | SLOs, traces, load report | blind spots, p99 pain                     |
| 7     | scale + economics           | capacity model            | premature complexity                      |
| 8     | leadership                  | ADRs, blueprint, COE      | governance theatre                        |

## Interview-grade questions you should be able to answer after each stage

- 0: Why can `Promise.all` be harmful for DB calls? What does the libuv pool limit?
- 1: Rank guards/interceptors/pipes/filters by execution order and say where authz belongs.
- 2: How do you keep a domain invariant when two requests hit it simultaneously?
- 3: Show how you would prove tenant isolation with a test, then with a schema.
- 4: Design an exactly-once *effect* pipeline on an at-least-once broker.
- 5: When do you *not* extract a service? Give a concrete seam test.
- 6: Write an SLO and its burn-rate alerts for checkout.
- 7: What breaks first at 10× and what does the fix cost?
- 8: Present an ADR you reversed, and why the reversal was the right call.
