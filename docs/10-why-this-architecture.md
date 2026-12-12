# 10 — Why this architecture and not another one

Every structural choice below has the same shape:
**decision → the alternative that is genuinely tempting → why rejected → what would make us switch.**
If a decision has no "switch trigger", it is dogma. This file is the antidote.

Selection criteria used everywhere (in priority order):
1. **Reversibility** — is this a one-way door (data model, tenancy, contracts) or two-way (folder,
   library)? One-way doors get proven before chosen; two-way doors get decided in 5 minutes.
2. **Smallest thing that survives the next stage** — no capability built for a stage you have not reached.
3. **Failure visibility** — prefer the design whose failure mode you can *see* in a test or a metric.
4. **Team size = 1..3** — every coordination tax (extra repo, extra service, extra schema) is paid
   by you alone, so it must buy something concrete.

---

## 1. Decisions, alternatives, and the reason to revisit

| # | Decision | Tempting alternative | Why rejected (for this project) | Switch when |
|---|----------|----------------------|----------------------------------|-------------|
| D1 | **Monorepo** (pnpm + Turborepo) | polyrepo per service | Contracts change weekly in a learning project; atomic contract+impl PRs prevent version hell. Polyrepo costs CI/CD and release plumbing you would learn *instead of* architecture. | ≥3 independent teams, different release cadence, or a compliance boundary requires separate access control. |
| D2 | **Modular monolith first** (stages 1–4) | microservices from day 1 | You cannot find a seam you have not felt. Splitting before you have invariants, transactions and events produces a *distributed monolith* — all the cost, none of the benefit, and the network becomes your transaction error handler. | A module already talks only via ports/events AND a team/scale reason exists (not a technical one). |
| D3 | **NestJS** | Express/Fastify/vanilla/Hono | We are training for large-org codebases: enforced module boundaries, DI (swappable ports for testing), lifecycle hooks, guards/pipes/filters as first-class. Express would make *you* invent these, badly, under deadline. Fastify-only is faster but gives no opinion on structure — the exact skill being trained. | Raw perf dominates (edge proxy, hot path) — then Fastify/Nest-on-Fastify per route, decided by a load test, not by taste. |
| D4 | **Vertical slices inside a service** (`modules/orders/**`) | `controllers/`, `services/`, `repositories/` | Layer-first folders make every cross-feature import legal, hide boundaries, and turn review into archaeology. Vertical slices make "who may import what" obvious and deletion safe. | Never as the default. Layer folders are acceptable *inside* one big module if it is genuinely one capability. |
| D5 | **Hexagonal-lite**: api/application/domain/infrastructure | full Clean/Onion with 15 abstractions; or anemic CRUD | Full clean arch here is ceremony (mappers for mappers). Anemic CRUD puts invariants nowhere, so they leak into controllers and break in the worker path. Four layers is the minimum that keeps domain testable with zero mocks. | A layer has < 3 files across the whole service → collapse it. Never keep an empty layer as decoration. |
| D6 | **Domain purity rule** (no Nest/ORM/HTTP in `domain/`) | "pragmatic" entities with ORM decorators | ORM-decorated entities couple business rules to schema; every migration becomes a domain change. The pure-domain test (unit tests with no mocks) is the only cheap proof the abstraction is real. | If the domain is truly CRUD (a lookup table, a settings blob) → skip the entity, use a query + DTO. Don't DDD a config table. |
| D7 | **Contract-first** (`libs/contracts`: OpenAPI + event schemas) | code-first, types shared by import | Shared TS types across services is fake decoupling: one rename breaks consumers at compile time only inside the repo, and *silently* across the wire. Schemas are checkable in CI and versionable. | Internal, within one deployable → share the type directly, don't ceremonialise it. |
| D8 | **Postgres as the primary store** | add MongoDB/Elasticsearch/Redis as "sources of truth" | Every extra authoritative store adds a dual-write consistency problem you must solve by hand. Postgres covers relational + JSONB + FTS + queues-lite; Redis is a cache, search is a projection. | A proven workload Postgres handles badly (faceted search at scale, time-series, graph) → add as a *derived read model*, never a write authority. |
| D9 | **Transactional outbox + at-least-once** | publish-after-commit; 2PC/XA | Publish-after-commit silently loses events on crash; 2PC across a broker and a DB is not reliably supported and blocks on failure. Outbox makes the event *part of the same commit* — correctness by construction. | Broker supports transactional produce consumed in the same DB tx (Kafka tx + read-committed) at stage 5+ scale — then still keep dedupe. |
| D10 | **Idempotent consumers** (`eventId` inbox) | "exactly-once delivery" belief | Exactly-once *delivery* is a myth in every practical broker; exactly-once *effect* is achievable and cheap. | Never. It is the invariant, not a phase. |
| D11 | **Events for cross-BC facts, sync calls for queries** | event everything / call everything | Event-everything makes ordering & UX impossible to reason about ("when is my order placed?"). Call-everything creates chains whose p99 = product of failures. Rule: commands/queries sync ≤ 2 hops with timeouts; state changes fan out as events. | A cross-BC read is on the hot user path and staleness is unacceptable → sync read with cache + fallback. |
| D12 | **Shared-schema multi-tenancy with enforced `tenant_id`** | schema-per-tenant / DB-per-tenant | Schema-per-tenant multiplies migrations and connection pools by tenant count; DB-per-tenant is a provisioning system, not a feature. Shared schema is the Amazon-ish default *if* isolation is structural (context in ALS, filter in the repo layer, leak test in CI). | A contractual/regulatory "dedicated data" requirement, or one tenant > ~40 % of load → move that tenant to its own schema/DB (the design keeps the option). |
| D13 | **AsyncLocalStorage for ambient context** | `Scope.REQUEST` providers | Request scope cascades through the whole DI graph: every injected provider becomes per-request (memory + GC + lost singletons). ALS gives the same ergonomics with zero DI cost — and works in consumers/cron where there is no HTTP request. | Never; ALS leaks across async boundaries only if you spawn unmanaged callbacks — cover that with a test. |
| D14 | **AuthZ deny-by-default, co-located policy** | authz in controllers only; or OPA from day 1 | Controller-only authz is bypassed by the first worker/CLI path. OPA/external PDP is real overhead (extra hop, extra ops) for one team. A policy object evaluated in guard **and** use-case is defence in depth at the right cost. | Multiple services need one shared, auditable policy language (stage 8) → externalise to OPA/Cedar with a cache. |
| D15 | **RBAC + one ABAC rule** | full ReBAC/relationship graph | ReBAC (Zanzibar-style) is a system in itself. For Atlas, roles + "owner-or-admin" covers the journeys; anything more is unearned complexity. | Multi-entity sharing/permissions (a buyer shares an order with a colleague) becomes core → then evaluate ReBAC. |
| D16 | **Testcontainers + real DB/broker in integration tests** | mocks everywhere | Mocked DBs prove your mock, not your SQL, migrations, or locking. Integration tests with real Postgres catch the C-class pitfalls (isolation, N+1, tx) that mocks hide by design. | Unit-level only for domain logic; mocking an external *vendor* is still right (you do not own its behaviour). |
| D17 | **Test pyramid, non-functional suites separate** | 100 % e2e "because user-facing" | E2E for everything is slow and flaky, so it gets skipped — the worst outcome. Domain/application units are fast and precise; e2e covers journeys J1–J5; load/chaos/security suites cover qualities. | Journey is the only place a bug is observable → write the e2e, accept the runtime. |
| D18 | **OTel, vendor-neutral** | vendor SDK/agent from day 1 | Vendor lock-in in instrumentation is the hardest lock-in to undo (it lives in every file). OTel keeps the choice at the collector. | Vendor gives a must-have capability (continuous profiler, RUM) → add on top, keep OTel as the base. |
| D19 | **ADRs in the repo, next to the code** | Confluence/wiki decision page | A decision that lives elsewhere rots; nobody reads it in review; it cannot be superseded by a PR. In-repo ADRs are reviewed and diffed like code. | Multi-repo org → central index that *links* to repo ADRs, never a copy. |
| D20 | **Docs + empty folder skeleton, no code** | a working scaffold you fill in | A working scaffold teaches *editing*, not *deciding*: the hard parts (tx boundaries, idempotency, tenant enforcement) arrive pre-solved and are never understood. Folder skeleton gives spatial memory of the target without stealing the decisions. | A production template is a different deliverable — use `tooling/generators` for that at stage 8. |
| D21 | **10 bounded contexts, one writer per table** | fewer, fatter contexts (e.g. one "Commerce") | Fatter contexts feel simpler early and become unextractable later (the classic distributed-monolith origin). 10 contexts are named up front precisely so that *seams are visible* while the code is still one process. | Two contexts always change together and share a tx → they are one context; merge honestly. |
| D22 | **Extract only ONE service at stage 5** | extract all 10 as a finale | You learn the same lessons from one extraction; ten extractions multiply ops work and teach nothing new. Low-risk first (`notifications`) so failure is cheap. | Extraction felt trivial → do a harder one (identity or payments) to feel the money-path pain. |

---

## 2. Why each decision lands at *that* stage and not earlier/later

Doing it earlier = paying cost without context. Doing it later = retrofitting a one-way door.

| Stage | Chosen way of working | Why now, not earlier | Cost of doing it later |
|-------|----------------------|----------------------|------------------------|
| 0 | TS/runtime/tooling first, no framework | Framework hides the runtime; you cannot debug what you cannot name (loop lag, pool exhaustion). | Every later perf bug is unattributable → blame the framework. |
| 1 | Modular monolith, vertical slices, dependency law in CI | Boundaries must be enforced *before* there is code to violate them; retrofitting boundary lint onto 30k lines of cross-imports is a refactor project. | Cross-module imports become load-bearing; splitting later means rewriting call sites. |
| 2 | Ports/adapters + real Postgres + migrations, ORM chosen behind a port | The ORM choice is a two-way door *only if* it lives behind a port. Prove your invariants before you tune storage. | ORM types in domain = schema-locked business logic forever. |
| 3 | Tenancy + authz before any distributed design | Tenant isolation is a one-way door (data model + every query + every event). Retrofitting `tenant_id` into a live schema and 200 queries is the single most expensive fix in SaaS. | Cross-tenant leak in prod; audit and backfill of every table. |
| 4 | Outbox/idempotency inside the monolith | You need async *pain* at low blast radius: duplicate events, retries, SIGTERM. Learning this after splitting means learning it on 9 services simultaneously. | Duplicate side effects and lost events become "normal", then unfixable without replays. |
| 5 | Extract one BC; contract-first; strangler | Only after seams are proven by ports/events + one real consumer of the events. Contracts become mandatory exactly when a second deployable exists. | Extracting modules that still share tables = shared DB, i.e. fake split. |
| 6 | SLOs, tracing, load tests | You cannot set an SLO before the journeys are implemented and the happy path is stable; and you cannot debug a distributed failure without traces. | Blind scaling: you buy capacity instead of fixing a query. |
| 7 | Capacity model, retention, CDC projections | Needs stage-6 numbers. Designing analytics/sharding before you have data volume is fiction. | Cost/retention surprises at the worst moment (data protection request). |
| 8 | Governance: ADRs, blueprint, fitness functions, paved road | You can only govern what exists and what you personally broke. Governance first = gatekeeping theatre. | Architecture drifts silently; onboarding cost per engineer grows linear. |

---

## 3. What this architecture deliberately does **not** have (and why)

- **No Kubernetes in stage 1** — you would debug YAML instead of transactions; compose is enough
  until stage 5 (and even then, K8s only after the Dockerfile and health probes are right).
- **No CQRS/Event Sourcing everywhere** — ES is a storage decision with a permanent tax (replay,
  versioning, projections, no ad-hoc queries). Atlas uses ES-style *audit* and *outbox*, not ES as
  the write model. Add per-context only if the context is a ledger (payments) and you can name the
  payoff. Trigger: "we need full history and temporal queries as a first-class requirement."
- **No GraphQL federation, no gRPC everywhere** — HTTP+JSON for external, events for internal facts.
  gRPC enters only if a measured latency/schema need appears (internal high-fanout calls).
- **No saga framework in stage 4** — a saga *is* a state machine you can write in 100 lines; adopting
  a framework hides the compensating logic that is the actual lesson.
- **No custom "framework" in `libs/`** — platform libs wrap infrastructure only. If a lib starts
  containing business meaning, it is a shared kernel leak and must be dissolved.
- **No service per technical layer**, no shared database between services, no chatty sync chains,
  no distributed transactions, no in-memory dedupe, no `forwardRef`, no `any`, no `synchronize:true`.
  These are the anti-patterns this architecture exists to make *structurally inconvenient*.

---

## 4. How you defend a decision in review (the sentence template)

> "We chose **X** because of **constraint C** (number/requirement). We rejected **Y** because it
> costs **Z** (coordinator/ops/consistency risk) which is unearned at our volume of **N**.
> This is a **one-way/two-way** door, so we validate it by **test/metric**. We revisit if **trigger T**."

If you cannot fill all six blanks, you do not have a decision — you have a preference.
