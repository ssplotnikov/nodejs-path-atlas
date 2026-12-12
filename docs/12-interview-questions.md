# 12 — Interview question bank by level (with probes and red flags)

How to use: cover the *Answer core*, then ask the *Probe*. The probe is what separates levels —
anyone can recite the answer, few can survive the second question. *Red flag* = answer that should
lower the score, even if it sounds confident.

Scoring per question: **0** no idea · **1** definition only · **2** core + one mechanism ·
**3** core + mechanism + failure mode + trade-off (this is middle+ / senior territory).

Level map: **L1** junior = stages 0–1 · **L2** middle = stages 2–3 · **L3** middle+ = stage 4 ·
**L4** senior = stages 5–6 · **L5** architect = stages 7–8.

---

## L1 — Junior (language, runtime, Nest basics)

| # | Question | Answer core | Probe (kills weak answers) | Red flag |
|---|----------|-------------|----------------------------|----------|
| 1.1 | What runs between two `await`s? | Microtask queue drains first, then macrotask/timer phases; libuv thread pool (4 by default) serves fs/dns/crypto/zlib | "Which of those does a Postgres query use?" → neither: it is socket I/O handled by the event loop + a connection pool, thread pool is not involved | Says "the thread sleeps" / "parallel threads" |
| 1.2 | `Promise.all` vs `for … await` | Parallel vs sequential; sequential = N× latency | "When is `Promise.all` worse?" → unbounded fan-out saturates DB pool / provider rate limits; need concurrency cap | Believes parallel is always faster |
| 1.3 | `==` vs `===`, and `NaN` | Strict equality, no coercion; `NaN !== NaN` | "How do you type-safely parse an incoming number?" → explicit parse + range check, not `+`/`Number()` blind casting | Relies on `== null` idiom without knowing |
| 1.4 | `any` vs `unknown` vs `never` | `unknown` requires narrowing before use; `never` = impossible branch/exhaustive check | "Where do you get untrusted data that must start as `unknown`?" → `req.body`, queue payload, `JSON.parse` | "I just use `any`, it's faster" |
| 1.5 | What does a Nest **pipe** do, and where in the lifecycle? | Transform + validate on the way to the handler, after guards, before the controller | "Can a pipe check DB uniqueness?" → no, I/O in validation duplicates the query and couples transport to persistence | Puts business rules in pipes |
| 1.6 | Order of middleware → guard → interceptor → pipe → controller? | middleware → guards → interceptors (pre) → pipes → handler → interceptors (post) → exception filter | "Why can an interceptor not make an unauthenticated request succeed?" → guards run before; and catching errors there masks failures | Cannot order them |
| 1.7 | Guard vs middleware for auth | Guard has DI + route metadata (`@Public`, roles), runs after middleware; middleware has no context of the handler | "Why deny-by-default?" → a new controller that forgot `@UseGuards` is the standard incident | Authz in controller inline |
| 1.8 | DI: singleton vs request scope | Singleton by default; request scope creates per-request instances and cascades to dependents | "Why is `Scope.REQUEST` dangerous in a busy service?" → every injected provider becomes per-request: memory churn, lost caches, slower boot of graph | "Request scope for user context" without knowing ALS |
| 1.9 | `forwardRef` — when? | Only for genuine circular refs; in 90 % of cases it means two modules are one, or a call should be an event | "Show me the design fix instead" → extract interface/port, publish event, merge modules | Uses it as normal practice |
| 1.10 | How do you know an endpoint is validated? | Global `ValidationPipe` with `whitelist`, `forbidNonWhitelisted`, `transform`; DTO decorated; e2e test asserts 400 | "What breaks if `whitelist` is off?" → mass assignment: client sets `role`, `tenantId`, `price` | Thinks validation is automatic |
| 1.11 | Structured logging — what 3 fields minimum? | timestamp, level, message + request/correlation id; plus service/env | "How does the id reach a consumer handler?" → propagated via message headers and ALS context | `console.log` everywhere |
| 1.12 | Status code for a validation error vs auth error vs conflict? | 400 (or 422) / 401 vs 403 / 409 | "Why 404 instead of 403 for another tenant's resource?" → avoid existence disclosure | Returns 500 for user errors |

---

## L2 — Middle (persistence, transactions, authz, tenancy)

| # | Question | Answer core | Probe | Red flag |
|---|----------|-------------|-------|----------|
| 2.1 | Where is a transaction opened and why? | At the use-case boundary: one command = one atomic change of one aggregate | "Two aggregates must change together — what do you do?" → redesign boundary or use events + saga; 2PC is not an option | Opens tx per repository call |
| 2.2 | How do you prevent lost updates? | Optimistic `version` column with conditional update + retry (or `SELECT … FOR UPDATE` when contention is measured) | "What does the retry loop need to not become a retry storm?" → bounded attempts, jitter, only on conflict errors | "Just lock the table" |
| 2.3 | Isolation levels — what does READ COMMITTED not prevent? | Non-repeatable reads, phantoms, write skew; SERIALIZABLE needed for invariants across rows | "Which level for a stock check?" → do not rely on level alone; conditional `UPDATE … WHERE available >= qty` returning row count | "Repeatable read fixes everything" |
| 2.4 | N+1: how do you find it? | Query counter in a test / trace with SQL spans / slow query log; then eager load or dataloader | "Why is a JOIN not always the answer?" → cartesian explosion with multiple collections; batch instead | "ORM handles it" |
| 2.5 | Connection pool sizing | pool ≤ (DB max_connections − admin) / replicas; monitor wait time | "What symptom tells you the pool is exhausted?" → latency spike with no CPU/DB load, growing wait metric, 500s after timeout | Sets 100 per replica "for speed" |
| 2.6 | Migration strategy for a rename | Expand/contract: add new → dual write → backfill → switch reads → drop old; 4 deploys, zero downtime | "What if you must roll back mid-way?" → old column still populated until final drop | Edits the applied migration |
| 2.7 | Why not put the ORM entity in the domain? | Schema changes would force domain changes; invariants live with the model, not the table; also makes domain unit-testable with no mocks | "Show me the mapper cost" → mapping code is the price of independent evolution; keep it dumb and tested | "One class is simpler" |
| 2.8 | Repository as a port vs as an ORM wrapper | Port is owned by the domain/application layer, speaks domain types; the wrapper leaks query semantics | "Give a method signature that would be a leak" → `findBySpecAndInclude(...)` or returning a QueryBuilder | Exposes ORM types |
| 2.9 | How do you prove tenant isolation? | Tenant from verified token → ALS context → repository-level enforced filter → **test that removing the filter fails CI**; cross-tenant read returns 404 | "What about background consumers and the CLI?" → same context propagated; no context = throw, not "no filter" | Trusts `tenantId` from body |
| 2.10 | RBAC vs ABAC — and where is the check? | Roles → permission set (RBAC); attribute rule (owner-or-admin) = ABAC; coarse check in guard, authoritative check in use-case (defence in depth) | "How do you keep policies out of 40 files?" → one policy module/object, tested; controller only names the permission | `if (user.role === 'admin')` inline |
| 2.11 | Money in code | Integer minor units + currency value object; rounding policy documented | "Where do you round, and why not in the DB?" → round once at the domain boundary with a stated rule; DB stores exact | float/`number` |
| 2.12 | Idempotency for a POST | Client supplies idempotency key; server stores key + request fingerprint + result in same tx as the effect; replay returns stored result | "What if the retry arrives while the first is still running?" → UNIQUE insert wins/loses: loser waits or returns 409-in-progress | "Retry is safe" without key |
| 2.13 | Why is `synchronize: true` banned? | Diffs schema blindly: destructive on rename/drop, no review, no data migration, races across replicas | "What replaces it in tests?" → Testcontainers + migrations, same path as prod | Never heard of it |
| 2.14 | Domain invariant under concurrency — where does it live? | In the aggregate, enforced by conditional SQL + retry; the DB constraint is the last line | "Name a constraint you would put in the schema" → `CHECK (available >= 0)`, `UNIQUE(tenant_id, sku)`, `CHECK (refunded <= captured)` | Enforces invariant in the controller |

---

## L3 — Middle+ (async, messaging, resilience)

| # | Question | Answer core | Probe | Red flag |
|---|----------|-------------|-------|----------|
| 3.1 | Why an outbox? | Publish and state change must commit atomically; write event row in the same tx, relay publishes, at-least-once, dedupe downstream | "What failure does the relay itself have?" → duplicate publish; also lag: needs a metric + alert; multi-replica relay needs `FOR UPDATE SKIP LOCKED` or leader election | Publishes after `await repo.save` |
| 3.2 | At-least-once → exactly-once *effect*: how? | `eventId` + inbox/dedupe table (or unique constraint on business key) committed with the side effect; consumer retries become no-ops | "Where do you store dedupe records and how do they get cleaned?" → same DB, TTL/partition pruning; keep long enough to cover max replay window | In-memory `Set` |
| 3.3 | Retry policy design | Bounded attempts, exponential backoff **with jitter**, retry only retryable classes (5xx/timeouts/429), retry budget, then DLQ | "Which errors must not be retried?" → validation/schema errors, 4xx business rejections, auth failures — they poison the queue and burn budget | Fixed 3 retries, no jitter, retries 400s |
| 3.4 | Ordering guarantees | Ordering is per partition/queue key; choosing the key = choosing your ordering domain (aggregate id) | "How do you handle an out-of-order event anyway?" → state machine rejects illegal transitions; keep a `lastVersion`/sequence guard | "Kafka guarantees order globally" |
| 3.5 | Graceful shutdown for a consumer | On SIGTERM: readiness → false, stop accepting, drain in-flight, ack/commit only after work completes, flush telemetry, close pools | "What breaks if you ack first?" → ack-then-crash loses the message; at-most-once effect | `process.exit(0)` in handler |
| 3.6 | Saga: orchestration vs choreography | Orchestrator: one place, explicit state machine, easier to reason/test; choreography: fewer moving parts, harder to see the whole flow | "What compensations for `order.placed` → payment fails?" → cancel order + release stock + notify; each step idempotent and reversible | "Use 2PC / DB transaction across services" |
| 3.7 | Timeouts, retries, circuit breaker — order of thinking | Timeout first (always), then bounded retries, then breaker (stop hammering a dying dependency), plus bulkhead and fallback | "How does a breaker differ from a retry budget?" → breaker is per-dependency state; budget is system-wide allowed retry fraction | No timeouts anywhere |
| 3.8 | Cron in a replicated service | Does not work: N replicas = N executions. Dedicated scheduler app + distributed lock or a queue-based single consumer | "How do you make a lock safe?" → lease TTL + fencing token/ownership check on write, not just "acquired" | `@Cron` inside the API process |
| 3.9 | Poison message | Max receives → DLQ with metadata (attempts, last error, headers) → alert → fix → replay tool (CLI), never edit-and-requeue blindly | "How do you replay safely?" → replay to a dedicated consumer with dedupe + rate limit; version-aware | Infinite requeue |
| 3.10 | Two ways a "duplicate" can hurt | Duplicate side effect (charge, email) and duplicate state change (double decrement); both need dedupe at effect boundary | "Dedupe on message id or business key?" → business key for cross-system effects, message id for internal; often both | "Duplicates are rare" |
| 3.11 | Backpressure | Bounded concurrency + prefetch limits + queue depth metric + shed load (429) instead of unbounded memory growth | "What metric proves it?" → consumer lag / queue depth vs arrival rate, plus memory of the pod | Unbounded `Promise.all` over messages |

---

## L4 — Senior (decomposition, contracts, observability, scale)

| # | Question | Answer core | Probe | Red flag |
|---|----------|-------------|-------|----------|
| 4.1 | When do you split a service? | When a module already interacts only via ports/events **and** an org/scale reason exists; split by business capability with its own data ownership | "Give me a seam test" → delete the module and see what breaks: only contracts should | Splits by technical layer |
| 4.2 | Shared database between two services — why fatal? | Independent schema change becomes a coordinated release; no ownership; hidden coupling defeats the split | "What about reporting?" → read model/projection fed by events or CDC | "We'll be careful" |
| 4.3 | Breaking event schema change, zero downtime | Dual publish (v1+v2) → migrate consumers → stop v1 → remove; or additive field + optional semantics; contract CI gate | "How does CI catch it?" → schema registry/compat check + consumer contract tests | Big-bang rename |
| 4.4 | Sync chain A→B→C→D on one request: what's wrong? | p99 compounds, blast radius = union of all failures, no partial degradation; convert non-essential hops to events or parallelize, cap at ~2 hops with timeouts | "How do you set the timeout of each hop?" → from the end-to-end latency budget divided by hop, minus queueing; not `default 30s` | "It's fine, it's fast" |
| 4.5 | Strangler rollout steps | Route behind a flag → shadow traffic (compare results) → small % → full → remove old path; rollback at each step | "What do you compare in shadow mode?" → response diff rate + latency + error classes, with a written tolerance | "Deploy both, pray" |
| 4.6 | SLO for checkout, with numbers | SLI = success rate of `PlaceOrder` < 1 s (or whatever the user perceives); target 99.9 %; error budget 43 min/month; multi-window burn-rate alerts (fast 2 %/1h, slow 10 %/6h) | "Why not alert on p99 alone?" → a bad p99 with 0.5 % traffic may be within budget; budget tells you when to stop shipping | "We alert when CPU > 80 %" |
| 4.7 | Tracing across HTTP and broker: what must propagate? | W3C `traceparent` (+ baggage for tenant) in headers/message attributes; span per I/O; sampling strategy decided (head/tail) | "Why can sampling lose the error you need?" → tail sampling/buffering keeps slow+error traces; head sampling at 1 % drops them | Logs only, no context |
| 4.8 | Cache invalidation for a tenant-scoped read | Invalidate on write (or versioned keys), TTL jitter, singleflight to prevent stampede, tenant in the key, stale-while-revalidate for reads | "What's the correctness risk?" → serving another tenant's data if tenant missing from key; that's why key construction is centralised | Cache without tenant in key |
| 4.9 | Capacity: what breaks first at 10×? | Usually DB connections/locks → then queue lag → then pod limits; answer with a measurement plan, not a guess | "Which single index or query would you fix first, and how do you know?" → slow log/trace top-N by total time, not by per-call time | "Kubernetes scales it" |
| 4.10 | Multi-region: what do you refuse to build? | Active-active for state needing strong invariants; define RPO/RTO first, pick active-passive for the write DB | "What is your RPO with async replication?" → seconds of committed data; state whether the business accepts it | "Active-active everywhere" |
| 4.11 | Reviewing someone's PR: your top 3 checks | Correctness/invariants + authz path, transaction & idempotency, operability (logs/metrics/trace/rollback) | "How do you keep it non-personal?" → talk about the system's failure mode, ask a question instead of issuing a verdict, label severity | Style nitpicking as blockers |
| 4.12 | Design a notification fan-out (10 min) | Event → rule/preference resolver → template render → per-channel job with attempts, dedupe key, rate limit per recipient, bounce handling, DLQ; idempotent, retryable | "How do you stop emailing a user 5× for the same order?" → dedupe on (eventId, recipient, channel) + suppression list | Synchronous send inside the request |

---

## L5 — Architect (decisions, economics, governance, leadership)

| # | Question | Answer core | Probe | Red flag |
|---|----------|-------------|-------|----------|
| 5.1 | How do you make an architecture decision? | State constraints and NFRs with numbers → 2–3 options → trade-off table → decide → record ADR with consequences and a revisit trigger → enforce with a fitness function | "What would change your mind?" → if you cannot answer, the decision is a preference | Chooses by fashion/vendor |
| 5.2 | One-way vs two-way doors — examples | One-way: tenancy model, event schema, primary key/ID strategy, data ownership. Two-way: library, folder, serialization format | "Which decision in this system will you regret most if wrong?" → tenant isolation model | Treats everything as reversible |
| 5.3 | Monolith vs microservices for a 10-person startup | Monolith with enforced module boundaries; services only when a seam and an org reason exist; cost of services = independent deploys + distributed debugging + data consistency | "What's the migration path if it grows?" → strangler fig, one context at a time, contracts first | Cargo-cult microservices |
| 5.4 | Availability math | 99.9 % = 43 min/month; a chain of 5 serial 99.9 % deps ≈ 99.5 % → ~3.6 h/month; parallelism/fallbacks decide the real number | "How do you get to 99.95 % with that chain?" → remove hops, degrade gracefully (skip non-essential), cache, async | "We'll add replicas" |
| 5.5 | Consistency choice on the money path | Strong where money is: single-writer aggregate + idempotent capture + reconciliation job against provider statements; eventual elsewhere | "What's your reconciliation policy for a mismatch?" → daily statement diff, alert, manual queue with audit; never silent auto-fix | Eventual consistency everywhere |
| 5.6 | Team topology influence | Boundaries follow ownership: stream-aligned teams per BC, platform team for `libs/`+`infra/`; a service two teams change weekly is misplaced | "What do you do with a shared kernel that keeps growing?" → dissolve it, move concepts into contexts, keep it <10 types | Ignores org design |
| 5.7 | Governance without gatekeeping | Paved road: templates, generated scaffolding, fitness functions in CI, reference blueprints; teams escape voluntarily because the road is faster | "How do you handle a team that bypasses it?" → make exceptions explicit and time-boxed (ADR), not silent | Review boards as blockers |
| 5.8 | Cost engineering | Cost per request / per tenant, unit economics; right-size, spot for batch, log volume and metric cardinality are the usual surprise | "Which of your log fields would you cut first?" → bodies and tenant-level metric labels | No cost awareness |
| 5.9 | Incident: you caused a duplicate-charge bug. What now? | Mitigate → quantify impact → COE with timeline, 5-whys, contributing factors (why did tests allow it?), action items with owners/dates; add the failing test | "What systemic fix, not a patch?" → dedupe enforced at effect boundary + a test that fails without it | Blames a person or "be more careful" |
| 5.10 | GDPR delete in an append-only audit log | Crypto-shredding: encrypt PII per subject, delete the key, keep the immutable record + tombstone proof; retention policy per data class | "How do you handle backups?" → key destruction covers them; documented RTO for key purge | `DELETE FROM audit` |
| 5.11 | Deprecation policy | Announce → dual-run → migrate consumers with telemetry on old-path usage → hard date → remove; contract CI prevents surprise breaks | "How do you know when it's safe to remove?" → zero traffic on the old path for N days, not "nobody complained" | Removes silently |
| 5.12 | What would you refuse to build, and how do you say it? | Say no to unearned complexity with a number: "this adds a distributed transaction for 2 % of traffic; we can do X instead for 1/10 the cost; revisit when Y" | "How do you disagree with a decision already made?" → raise once in writing with evidence, then disagree and commit | Silent compliance then sabotage |

---

## Cross-level trap questions (use at any level, they reveal depth instantly)

1. **"Your service is slow. What is the first thing you look at?"**
   Good: trace/slowest span + error/latency histogram by route, then DB plan, then loop lag. Bad: "add more replicas".
2. **"What happens if the broker is down for 10 minutes?"**
   Good: outbox keeps accepting writes, relay backlogs with lag alert, reads unaffected, replay after recovery; specified degradation. Bad: "requests fail".
3. **"Where can this system silently lose data?"** — the sharpest question in the bank.
   Good answer names concrete spots: in-memory buffer before commit, ack-before-work, catch-and-swallow, unawaited promise, log-only failure, missing outbox, fire-and-forget HTTP.
4. **"Show me a bug you caused and the test you added after."** No answer = no production maturity, regardless of level.
5. **"What in this repo would you delete?"** Tests for over-engineering awareness; a candidate who defends every file has never maintained code.
6. **"Which is worse: duplicate email or missing email?"** Forces explicitness about delivery semantics and business tolerance.

---

## System-design prompts (10–15 min, scored on structure not completeness)

| Prompt | Must mention | Bonus |
|---|---|---|
| Place-order journey end-to-end | idempotency key, tx boundary, outbox, stock reservation, payment intent, failure compensation | price snapshot, quota check, cancel path |
| Notification fan-out | preferences, dedupe key, per-channel queue, attempts/DLQ, bounce → suppression | rate limits per recipient, templating versioning |
| Multi-tenant onboarding | tenant creation, owner member, default plan, quota init, audit | idempotent retries, "resume onboarding" after crash |
| Order list read model | pagination (keyset, not offset), tenant filter, index order, cache | consistency expectations vs write model |
| Refund saga | states, compensation, partial refunds, reconciliation | provider idempotency key, audit hash chain |
| Rate limiting at the gateway | per-tenant + per-route, token bucket, distributed counter | fair-share for noisy neighbour, 429 with Retry-After |

---

## How to grade a candidate (and yourself)

- **L1 pass:** explains mechanism, not just names. One probe survived.
- **L2 pass:** mechanism + failure mode + a test they would write.
- **L3 pass:** async correctness without prompting; names duplicates/loss before you ask.
- **L4 pass:** numbers (latency budget, availability, cost), trade-off framed by constraint, rollback named.
- **L5 pass:** decision process visible, org and cost considered, can say no with a number and a revisit trigger.

Red flag to level down independent of answers: no numbers, no failure modes, no rollback, "we never had that problem",
and treating any question as an invitation to list technologies.
