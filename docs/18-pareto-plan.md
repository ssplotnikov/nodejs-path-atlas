# 18 — Pareto plan (80/20)

Pareto = **ORDER, not scope cut**. You build the whole repo. The 20% first because it produces 80%
of the hiring signal (middle/middle+ NestJS offer); the remaining 80% is done after, as time allows.

## The 20% — do these first, in this order

| # | Slice | Steps | Proof (what a reviewer sees) |
| - | ----- | ----- | ---------------------------- |
| 1 | Order vertical slice in `atlas-monolith` | 6–20 | Money + Order invariants + PlaceOrder tx + repo + controller, unit + integration tests |
| 2 | AuthN/AuthZ + tenant isolation | 21–26 | JWT guard + ALS tenant context + RBAC + cross-tenant leak test that fails loudly |
| 3 | Outbox + idempotent consumer + drain | 31–36 | duplicate delivery harmless; SIGTERM drain test; replay CLI |
| 4 | Minimal observability | 41–43, 45–46 | OTel trace HTTP→DB→broker; 3 SLOs; one N+1 fixed with before/after numbers |
| 5 | Evidence docs | 5 ADRs, 3 journal entries, README numbers | trade-offs stated, numbers real |
| 6 | Apply | job track weeks 9–16 (start early) | 10 applications/week, 8 rehearsed deep-dives |

That is ~40% of the steps and ~80% of the interview surface.

## The 80% — deferred backlog (do after the 20%, in this order, as time allows)

- Stage 5 service extraction (steps 49–54), then one ADR on the strangler seam.
- Stages 7–8 (architect track, economics) — read + build after stage 6.
- Remaining services under `services/`, `bff-admin`, `cli`, gateway slices beyond authn+tenancy.
- Analytics/experiments BC, dashboards-as-code, chaos suite, full load-test scenarios.
- ADR backlog: 5 first, the rest later.
- Skeleton filling order: monolith + the 5 platform libs it imports
  (`shared-kernel`, `platform-config`, `platform-testing`, `platform-logging`, `platform-postgres`),
  then the other libs, services, apps.

Nothing is deleted — each item has a place in the order above.

## Pareto check before any task

1. Does it shorten time-to-offer? (feature/test on the order flow → yes; polishing `bff-admin` → later)
2. Does it produce evidence a reviewer can see? (test, ADR, number, trace → yes)
3. If postponed, what breaks? (nothing → backlog)

## Do first, never postponed (cheap, high signal)

tenant leak test · domain tests · outbox + idempotency · one SLO · ADRs · journal · README numbers.

See `docs/11-job-plan.md` §7 and §8.
