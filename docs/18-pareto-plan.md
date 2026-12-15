# 18 — Pareto plan (80/20)

The 20% of this repo that produces 80% of the hiring signal (middle/middle+ NestJS offer).
Everything else is optional, post-hire, or deliberately cut.

## The 20% — do these, in this order

| # | Slice | Steps | Proof (what a reviewer sees) |
| - | ----- | ----- | ---------------------------- |
| 1 | Order vertical slice in `atlas-monolith` | 6–20 | Money + Order invariants + PlaceOrder tx + repo + controller, unit + integration tests |
| 2 | AuthN/AuthZ + tenant isolation | 21–26 | JWT guard + ALS tenant context + RBAC + cross-tenant leak test that fails loudly |
| 3 | Outbox + idempotent consumer + drain | 31–36 | duplicate delivery harmless; SIGTERM drain test; replay CLI |
| 4 | Minimal observability | 41–43, 45–46 | OTel trace HTTP→DB→broker; 3 SLOs; one N+1 fixed with before/after numbers |
| 5 | Evidence docs | 5 ADRs, 3 journal entries, README numbers | trade-offs stated, numbers real |
| 6 | Apply | job track weeks 9–16 (start early) | 10 applications/week, 8 rehearsed deep-dives |

That is ~40% of the steps and ~80% of the interview surface.

## The 80% — safe to skip or thin out

- Stage 5 service extraction (steps 49–54) → replace with one ADR: "why we stopped at the monolith".
- Stages 7–8 (architect track, economics) → read later, do not build.
- 8 extracted services under `services/`, `bff-admin`, `cli` beyond `replay`, gateway beyond authn+tenancy → skeletons stay as folders/READMEs only.
- Analytics/experiments BC, dashboards-as-code, chaos suite, load-test polish (one k6 scenario, 3 numbers is enough).
- 22-ADR backlog → 5 real ADRs.
- Skeleton completeness race: do NOT fill every module. The monolith + the 5 platform libs it actually imports
  (`shared-kernel`, `platform-config`, `platform-testing`, `platform-logging`, `platform-postgres`) are the 20%.

## Pareto check before any task

1. Does it shorten time-to-offer? (feature/test on the order flow → yes; polishing `bff-admin` → no)
2. Does it produce evidence a reviewer can see? (test, ADR, number, trace → yes)
3. If cut, who notices? (nobody → cut)

## Never cut (cheap, high signal)

tenant leak test · domain tests · outbox + idempotency · one SLO · ADRs · journal · README numbers.

See `docs/11-job-plan.md` §7 (cut list) and §8 (stop rules).
