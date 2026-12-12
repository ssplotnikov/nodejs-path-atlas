# 11 — Job plan: from this repo to a middle / middle+ Node.js offer

Purpose of this file: turn a learning repo into a **hiring asset** with a deadline.
Learning without an exit date becomes a hobby; applying without an artifact becomes spam.

**Target:** middle (or middle+) Backend Node.js / NestJS position, remote or hybrid.
**Hard exit date: 16 weeks from stage 1, 10 h/week.** If a stage overruns, cut scope (§7), do not move the date.

______________________________________________________________________

## 1. What "middle" means in the offer, restated as deliverables

An employer pays middle for: *ships features alone in existing code, does not create incidents,
can debug, writes tests, reviews others' code, explains trade-offs.*
So the plan optimises for **evidence of those five**, not for "finished curriculum".

| Employer signal           | Artifact in this repo that proves it                             |
| ------------------------- | ---------------------------------------------------------------- |
| Ships features alone      | 4–6 closed features per stage, each with tests + PR description  |
| Does not create incidents | pitfall-driven tests: duplicate event, SIGTERM, tenant leak, N+1 |
| Can debug                 | `docs/journal/` entries with real trace, numbers, root cause     |
| Writes tests              | domain tests with zero mocks, Testcontainers integration tests   |
| Reviews code              | 5 review notes in `docs/reviews/` (own PRs and one OSS PR)       |
| Explains trade-offs       | ADRs + `docs/10-why-this-architecture.md` rehearsed out loud     |

## 2. Stage order for the job (not for completeness)

```
0  Foundations        →  1 Nest core        →  2 Persistence/DDD  →  3 AuthN/AuthZ/Tenancy
                                                                          ↓
        APPLY (weeks 12–16)  ←  6 Observability/SLO  ←  4 Async/Messaging
                     ↑
              5 one service extraction — OPTIONAL, only if target jobs list microservices
```

Stages 7–8 are **not** on the job path. They are your post-hire / senior track; they only add
interview small talk. Read them, do not build them now.

## 3. Week-by-week (10 h/week, ~16 weeks)

| Weeks | Focus                                                              | Output that goes into the repo                                                                | Gate before advancing                                   |
| ----- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 1–2   | Stage 0: TS strict + Node runtime + pnpm/turbo                     | workspace skeleton, lint/tsconfig base, 1 blog-length journal entry on event loop             | CI green + typecheck + tests < 2 min                    |
| 3–5   | Stage 1: Nest core, vertical slices, config, errors, OpenAPI       | `apps/atlas-monolith` with catalog+orders, global pipe/filter/config, 20 domain+api tests     | deleting a guard breaks a test; no logic in controllers |
| 6–8   | Stage 2: Postgres, migrations, ports/adapters, tx, optimistic lock | schema+migrations, repo ports+adapters, 10 Testcontainers tests, 3 `EXPLAIN` notes            | domain imports nothing from ORM/Nest                    |
| 9–11  | Stage 3: authN/authZ/tenancy/audit                                 | JWT+JWKS guard, tenant context (ALS), RBAC+1 ABAC rule, cross-tenant leak suite, threat model | leak test fails loudly if tenant filter removed         |
| 12–13 | Stage 4: outbox, consumer, DLQ, idempotency, graceful shutdown     | outbox+relay, idempotent consumer, replay CLI, SIGTERM drain test                             | duplicate delivery harmless; queue lag alert            |
| 14–15 | Stage 6: OTel, metrics, 3 SLOs, load test                          | `ops/slo`, dashboards-as-code, load report p50/p95/p99, 1 bottleneck fixed with before/after  | alert → trace in < 2 clicks                             |
| 16    | Packaging + applications at full speed                             | README with numbers, 5 ADRs polished, 8 deep-dives rehearsed, resume updated                  | 10 applications/week out the door                       |

**Compressed variants:** 20 h/week → 8 weeks (drop stage 4 depth to outbox+idempotent consumer only).
5 h/week → ~7 months (acceptable only with a written date; otherwise you will drift).

## 4. Weekly cadence (repeat every week)

```
1 h  read the stage theory (this docs folder + one authoritative source)
6 h  build: one vertical slice at a time, commit small, run tests constantly
2 h  tests + hardening: the pitfall for this stage, written as a failing test first
1 h  write: journal entry (what broke, exact error, fix, number) + ADR if a trade-off appeared
```

Sunday 30 min: update the progress tracker at the bottom of this file. Non-negotiable — it is your
only source of truth about whether you are on schedule.

## 5. Job-search track (starts week 9, in parallel — not after)

| Week  | Action                                                                                                                      |
| ----- | --------------------------------------------------------------------------------------------------------------------------- |
| 9     | Resume draft with 3 bullets from this project (§9). GitHub profile README with 5-line project pitch + architecture diagram. |
| 10    | Buy/borrow 2 mock interviews; answer 8 deep-dives out loud on camera, 2 min each.                                           |
| 11    | First 5 applications. Note every rejection reason; expect silence, it is not a signal about you.                            |
| 12–16 | 10 applications/week. 1 algorithmic task/day (30 min). 1 system-design-lite sketch/week (§6).                               |
| 16+   | Keep shipping to the repo weekly (a small feature or a fix) so it does not look abandoned. Recruiters check commit recency. |

Funnel reality (per 100 applications): ~10–20 answers, ~5 interviews, 1–3 offers at middle level.
One "no" from a weak-algorithm round ≠ architecture skill problem — fix the round that failed.

## 6. The 8 deep-dives you must be able to deliver in 2 minutes, no notes

1. Nest request lifecycle order; where authz truly belongs and why guards alone are not enough.
1. Why a modular monolith first; the exact seam test you would use to extract a service.
1. Transaction boundary = use-case boundary; why no HTTP/broker I/O inside a tx.
1. Optimistic vs pessimistic locking; what happens on a concurrent order placement.
1. Exactly-once *effect* on an at-least-once broker: outbox + inbox + idempotency key.
1. Tenant isolation: how it is structural, and the test that proves it cannot leak.
1. N+1 found by a test/trace; the before/after number and the index you added.
1. SLO + error budget + burn-rate alert for checkout; p99 vs average.

System-design-lite sketches to be able to draw in 10 min: checkout flow, notification fan-out,
tenant onboarding, refund saga, read model for order list, rate limiting at the gateway.

## 7. Cut list (when you are behind — cut in this order)

1. Stage 5 service extraction → replaces with an ADR "why we stopped at a monolith, with a seam plan".
1. Analytics/experimentation BC → out of scope entirely.
1. Dashboards-as-code → keep SLO definitions + 1 screenshot of a dashboard.
1. Chaos suite → keep ONE test: kill the broker mid-flow.
1. `bff-admin` / `cli` polish → CLI keeps only `replay`.
1. Beautiful load test → one k6 scenario, 3 numbers, honesty about the environment.

Never cut: tenant leak test, domain tests, outbox+idempotency, one SLO, ADRs, journal.

## 8. Stop rules

- **Stop learning, start applying** when week 16 arrives OR when gates for stages 0–4 are green,
  whichever is first. Extra polish has diminishing returns at middle level.
- **Stop a stage** when it exceeds 1.5× its budget: cut per §7, log the debt as an ADR, move on.
- **Stop the repo, not the skills**: if life interrupts, keep the weekly tracker updated so resuming
  is a decision, not a restart.

## 9. Resume bullets (fill the numbers, never lie)

> **Atlas — multi-tenant B2B commerce platform (pet project, NestJS/PostgreSQL)**
>
> - Designed a modular monolith of 10 bounded contexts with enforced layer boundaries (dependency-cruiser
>   in CI); extracted `notifications` into a separate service via strangler pattern with zero downtime.
> - Implemented transactional outbox + idempotent consumers on at-least-once messaging, making
>   duplicate delivery harmless (proven by replay test); 0 lost events across SIGTERM/kill drills.
> - Enforced tenant isolation structurally (AsyncLocalStorage context + repository-level filter) and
>   covered it with a cross-tenant leak suite in CI.
> - Defined 3 SLOs with burn-rate alerts and OTel tracing across HTTP → Postgres → broker → consumer;
>   fixed an N+1 that cut order-list p99 from X ms to Y ms at Z rps (k6).
> - Maintained ADRs and postmortems; documented 20+ concrete failure modes in the design docs.

## 10. Anti-patterns that make pet projects worthless (avoid all)

- No deployable demo and no numbers → reads as tutorial code.
- 40 000 lines, no tests, no docs → reads as a liability.
- Perfect folder tree, zero features → reads as procrastination.
- "Microservices" with one Postgres → reads as cargo cult, and they will ask about it.
- README that lists technologies instead of problems solved.
- Endless refactor instead of a shipped feature every week → the only fatal one.

## 11. Progress tracker (update weekly, 30 min)

```
Stage 0  foundation      [ ] start ____  [ ] gate ____
Stage 1  nest core       [ ] start ____  [ ] gate ____
Stage 2  persistence     [ ] start ____  [ ] gate ____
Stage 3  tenancy/authz   [ ] start ____  [ ] gate ____
Stage 4  async/messaging [ ] start ____  [ ] gate ____
Stage 5  extraction      [ ] skipped /  [ ] start ____  [ ] gate ____
Stage 6  observability   [ ] start ____  [ ] gate ____
Packaging                [ ] resume  [ ] github README  [ ] 5 ADRs  [ ] 8 deep-dives rehearsed
Job search               [ ] week 11 first 5 applications  [ ] 10/week ongoing  [ ] offers ____
Hard exit date: ____________
```

## 12. Honest calibration (repeat this to yourself, not to interviewers)

This repo, finished through stage 4 + 6 with real tests and a deployed demo, is **enough technical
surface for a middle offer**. What it cannot manufacture: paid teamwork, code review by seniors,
deadline pressure, on-call. Fill those with 1–2 real OSS PRs and, ideally, freelance work — and ask
explicitly for code review in interviews; the questions you ask signal seniority more than the answers.
