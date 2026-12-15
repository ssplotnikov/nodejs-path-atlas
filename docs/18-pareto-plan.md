# 18 — Pareto plan (80/20)

> **★ 20% = do first**  ·  **○ 80% = later, in order, as time allows.**  Nothing is cut.
> Pareto = order, not scope cut.
>
> **★ 20% (in short):** order slice · authz+tenant leak · outbox+idempotency · OTel+3 SLOs+1 fix · 5 ADRs+journal+numbers · apply.

## ★ The 20% — do these first, in this order

| # | Slice | Steps | Proof (what a reviewer sees) |
| - | ----- | ----- | ---------------------------- |
| ★ 1 | Order vertical slice in `atlas-monolith` | 6–20 | Money + Order invariants + PlaceOrder tx + repo + controller, unit + integration tests |
| ★ 2 | AuthN/AuthZ + tenant isolation | 21–26 | JWT guard + ALS tenant context + RBAC + cross-tenant leak test that fails loudly |
| ★ 3 | Outbox + idempotent consumer + drain | 31–36 | duplicate delivery harmless; SIGTERM drain test; replay CLI |
| ★ 4 | Minimal observability | 41–43, 45–46 | OTel trace HTTP→DB→broker; 3 SLOs; one N+1 fixed with before/after numbers |
| ★ 5 | Evidence docs | 5 ADRs, 3 journal entries, README numbers | trade-offs stated, numbers real |
| ★ 6 | Apply | job track weeks 9–16 (start early) | 10 applications/week, 8 rehearsed deep-dives |

~40% of the steps, ~80% of the interview surface.

### ★ 20% checklist

- [ ] **★ Money** + tests (step 6)
- [ ] **★ Clock/IdGenerator** + fakes + tests (step 7)
- [ ] **★ Monolith bootstrap**: env.schema + main + health (steps 8–9)
- [ ] **★ Stage 1 gate** (step 10)
- [ ] **★ Order aggregate** + PlaceOrder use-case + repo + controller (steps 14–18)
- [ ] **★ Tenant leak suite** (step 26)
- [ ] **★ Outbox + idempotent consumer + SIGTERM drain** (steps 31–36)
- [ ] **★ OTel + 3 SLOs + 1 bottleneck fix with numbers** (steps 41–46)
- [ ] **★ Evidence**: 5 ADRs, journal, README numbers
- [ ] **★ Applications** (10/week)

## ○ The 80% — deferred backlog (after the 20%, in this order, as time allows)

- ○ Stage 5 service extraction (steps 49–54), then one ADR on the strangler seam.
- ○ Stages 7–8 (architect track, economics) — read + build after stage 6.
- ○ Remaining services under `services/`, `bff-admin`, `cli`, gateway slices beyond authn+tenancy.
- ○ Analytics/experiments BC, dashboards-as-code, chaos suite, full load-test scenarios.
- ○ ADR backlog: 5 first, the rest later.
- ○ Skeleton filling order: monolith + the 5 platform libs it imports (`shared-kernel`, `platform-config`, `platform-testing`, `platform-logging`, `platform-postgres`), then the other libs, services, apps.

Nothing is deleted — each item has a place in the order above.

## Pareto check before any task

1. Does it shorten time-to-offer? (feature/test on the order flow → **★ now**; polishing `bff-admin` → ○ later)
2. Does it produce evidence a reviewer can see? (test, ADR, number, trace → **★**)
3. If postponed, what breaks? (nothing → ○ backlog)

## ★ Do first, never postponed (cheap, high signal)

tenant leak test · domain tests · outbox + idempotency · one SLO · ADRs · journal · README numbers.

See `docs/11-job-plan.md` §7 and §8.
