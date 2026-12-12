# 06 — Pitfall catalogue (read before each stage, revisit after each bug)

Format: **symptom → cause → fix → how to prevent**.

______________________________________________________________________

## A. TypeScript / Node runtime

| #   | Symptom                                    | Cause                                                      | Fix / prevention                                                                 |
| --- | ------------------------------------------ | ---------------------------------------------------------- | -------------------------------------------------------------------------------- |
| A1  | `any` spreads through the app              | untyped `JSON.parse`, `req.body`, library gaps             | parse with a schema (zod) at every boundary; ban `any` in lint                   |
| A2  | "works in dev, fails in prod"              | running TS through `ts-node`, different module resolution  | build to `dist`, run compiled JS, one module system                              |
| A3  | Event loop stalls under load               | sync crypto/json/hash on big payloads, huge `JSON.parse`   | worker_threads / streams; measure loop lag as a metric                           |
| A4  | Random slow requests                       | libuv pool (4) saturated by fs/dns/crypto                  | raise pool size, use async APIs, cache DNS                                       |
| A5  | `await` in `for` → slow batch              | sequential I/O                                             | `Promise.all` with bounded concurrency (p-limit) — but never unbounded on DB     |
| A6  | Unhandled rejection kills process silently | no `unhandledRejection` handler, fire-and-forget promises  | handler logs + exits; every async path awaited or explicitly voided with comment |
| A7  | Memory grows until OOM                     | listener leaks, maps as cache, request-scoped accumulators | bounded LRU + TTL, heap snapshots, memory metric                                 |
| A8  | Dates wrong by hours                       | `Date` + local timezone in DB                              | store UTC `timestamptz`, ISO strings on the wire, `Clock` port for testability   |
| A9  | Float money drift                          | `number` arithmetic                                        | integer minor units + currency VO; rounding policy documented                    |

## B. NestJS / DI

| #   | Symptom                                            | Cause                                                                    | Fix / prevention                                                       |
| --- | -------------------------------------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------- |
| B1  | `Nest can't resolve dependencies`                  | provider not exported / wrong module                                     | export the provider; keep imports layered; read the DI error literally |
| B2  | `forwardRef` everywhere                            | circular module import                                                   | replace call with event/port; split module                             |
| B3  | Everything is request-scoped                       | one `Scope.REQUEST` provider                                             | use AsyncLocalStorage for ambient context                              |
| B4  | Validation silently skipped                        | pipe not global, or DTO lacks decorators, or `transform` off for numbers | global pipe + `enableImplicitConversion:false` + e2e test per endpoint |
| B5  | Type confusion from query params                   | string "false" truthy                                                    | explicit transform/parse per field; `@Type(() => Boolean)` pitfalls    |
| B6  | Errors return 200                                  | interceptor catches and returns object                                   | never catch-all in interceptors; central filter only                   |
| B7  | Guards not applied to one route                    | order of `@UseGuards` vs global, or a new controller forgot it           | global authN guard + explicit public decorator (deny by default)       |
| B8  | Interceptor hides stack traces                     | response mapping swallows exception                                      | map only on success path                                               |
| B9  | Slow startup / huge image                          | importing everything into `main.ts`                                      | bootstrap only; lazy modules; multi-stage build                        |
| B10 | Cron runs N times                                  | scheduler inside every replica                                           | dedicated scheduler app + distributed lock                             |
| B11 | `@nestjs/config` values undefined in tests         | relying on real env                                                      | typed config provider, test config factory                             |
| B12 | Circular `index.ts` barrels → undefined at runtime | barrel re-export cycle                                                   | no barrels that cross layers; import concrete files                    |

## C. Database / ORM / transactions

| #   | Symptom                             | Cause                                                             | Fix / prevention                                                        |
| --- | ----------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------- |
| C1  | N+1 queries                         | lazy relations in a loop                                          | eager explicit joins, dataloader, assert query count in tests           |
| C2  | Pool exhausted, requests hang       | pool size × replicas > DB max_connections                         | pool = DB_max / replicas − headroom; pgbouncer; alert on pool wait      |
| C3  | Lost updates                        | read-modify-write without version/lock                            | optimistic `version` column; retry on conflict; or `SELECT FOR UPDATE`  |
| C4  | Transaction never commits           | missing await, early return, thrown-and-caught                    | tx managed by unit-of-work wrapper; test asserts commit                 |
| C5  | Deadlocks                           | inconsistent lock ordering                                        | fixed order (by aggregate id), short tx, retry with jitter              |
| C6  | Migration breaks deploy             | destructive change deployed before code/dependent replicas update | expand/contract: add → dual-write → backfill → switch → drop            |
| C7  | `synchronize: true` in prod         | convenience                                                       | migrations only; CI check for the flag                                  |
| C8  | Slow query appears with data volume | missing index / non-sargable predicate                            | `EXPLAIN ANALYZE` in review; index per access pattern; monitor slow log |
| C9  | Cross-tenant data leak              | missing `tenant_id` filter                                        | repository-level tenant enforcement + leak test suite                   |
| C10 | Implicit cast kills index           | string param vs uuid/bigint column                                | type the params; check plan, not assumptions                            |
| C11 | ORM hides your SQL                  | no visibility                                                     | log slow queries only; `EXPLAIN` hot paths in a journal entry           |

## D. Async / messaging / distributed

| #   | Symptom                              | Cause                                        | Fix / prevention                                                                       |
| --- | ------------------------------------ | -------------------------------------------- | -------------------------------------------------------------------------------------- |
| D1  | Ghost events                         | publish before commit                        | transactional outbox + relay                                                           |
| D2  | Lost events                          | publish after commit without retry           | outbox, not "publish and hope"                                                         |
| D3  | Duplicate side effects               | at-least-once + no dedupe                    | idempotent consumer with `eventId` in inbox table                                      |
| D4  | Retry storm                          | unlimited retries, no jitter, retrying 4xx   | bounded retries + jitter + retry budget + DLQ for poison                               |
| D5  | Half-processed message at deploy     | no graceful shutdown                         | SIGTERM drain, ack after commit                                                        |
| D6  | Ordering violated                    | partitioned key changed / multiple consumers | partition by aggregate id; single consumer per key; state machine rejects out-of-order |
| D7  | Consumer lag unnoticed               | no metrics                                   | lag metric + SLO + alert on burn rate                                                  |
| D8  | Distributed monolith                 | sync chain A→B→C→D per request               | switch to events; keep sync chain ≤ 2 hops with timeouts                               |
| D9  | Shared DB between services           | "just for reporting"                         | read models/projections; data ownership                                                |
| D10 | Event schema change breaks consumers | no versioning                                | `schemaVersion` + compatibility check in CI + dual-publish window                      |
| D11 | Saga gets stuck forever              | no timeout/compensation                      | per-step timeout, compensate, dead-letter saga with manual op                          |

## E. Security

| #   | Symptom                          | Cause                                   | Fix / prevention                                                     |
| --- | -------------------------------- | --------------------------------------- | -------------------------------------------------------------------- |
| E1  | Tenant isolation broken          | tenant from body/query                  | tenant from verified token/context only                              |
| E2  | AuthZ bypass via worker/CLI path | authz only in controller                | policy enforcement inside use-case; shared policy module             |
| E3  | Token forgery                    | `alg` not pinned, `aud`/`iss` unchecked | verify with JWKS, pin alg, check claims, short TTL                   |
| E4  | PII in logs                      | logging whole objects/errors            | explicit log fields, redaction filter, test asserts no email in logs |
| E5  | Mass assignment                  | no whitelist                            | global `whitelist` + explicit DTO                                    |
| E6  | Unbounded uploads/queries        | no limits                               | body size, page size caps, query timeout                             |
| E7  | Vulnerable deps                  | never audited                           | CI audit + automated PRs + monthly triage                            |
| E8  | Secret leaked in repo            | .env committed                          | secret scanning hook, rotate, move to secret manager                 |

## F. Performance / scale

| #   | Symptom                       | Cause                                      | Fix / prevention                                                     |
| --- | ----------------------------- | ------------------------------------------ | -------------------------------------------------------------------- |
| F1  | p99 much worse than p50       | GC, locks, cold cache, one slow dependency | histograms + traces; budget per hop; isolate slow path into async    |
| F2  | Cache stampede on expiry      | all keys expire together                   | TTL jitter + singleflight + stale-while-revalidate                   |
| F3  | Cache correctness bugs        | invalidation on write missing              | invalidate on write, or versioned keys; treat cache as a bug surface |
| F4  | CPU-bound pod throttled       | CPU limits too low for Node                | limits ≥ 2× requests; autoscale on latency, not just CPU             |
| F5  | Connection churn              | new client per request                     | singletons, keep-alive, HTTP agent pooling                           |
| F6  | Costs explode on logs/metrics | high cardinality labels, log everything    | sampling, allowed label list, log levels per env                     |

## G. Process / organization

| #   | Symptom                          | Cause                                | Fix / prevention                                              |
| --- | -------------------------------- | ------------------------------------ | ------------------------------------------------------------- |
| G1  | Architecture drifts from the doc | no enforcement                       | fitness functions in CI (dependency-cruiser, contract tests)  |
| G2  | Endless refactor, no delivery    | "fix it properly" without milestones | strangler pattern, small reversible steps, feature flags      |
| G3  | Boundaries fight the team        | service per team mismatch            | team topologies drive boundaries; revisit ownership quarterly |
| G4  | Undocumented decisions           | speed over writing                   | ADR in the same PR as the change                              |
| G5  | Reviewer bottleneck              | huge PRs                             | small PRs, review rotation, severity labels                   |
