# 08 — Architect track

You do not become an architect by writing more code. You become one when other people can make good
decisions without you, using artefacts you left behind.

______________________________________________________________________

## 1. Non-functional requirements as first-class input

Write NFRs with numbers before design. Template:

```
NFR-01 Latency: PlaceOrder p99 ≤ 800 ms at 200 rps, list endpoints p99 ≤ 200 ms.
NFR-02 Availability: 99.9 % monthly for read journeys, 99.5 % for write (error budget stated).
NFR-03 Consistency: order state strongly consistent per aggregate; analytics may lag ≤ 5 min.
NFR-04 Durability: RPO ≤ 1 min, RTO ≤ 30 min for the primary DB.
NFR-05 Isolation: no cross-tenant read possible by construction; proven by CI test.
NFR-06 Cost: ≤ $X per 1k orders; log volume ≤ Y GB/day.
NFR-07 Evolvability: any service deployable independently, no coordinated releases.
NFR-08 Security: OWASP ASVS L2 for auth surfaces; audit trail for money/admin actions.
```

Every design decision must cite which NFR it serves or trades against. If nothing cites it, delete it.

## 2. Decision mechanics

- **One-way doors** (tenancy model, ID strategy, event schema, data ownership, money representation):
  slow down, prototype, ADR, explicit revisit trigger.
- **Two-way doors** (library, folder, serialization, cache vendor): decide in minutes, move on.
- **Reversibility budget**: any decision that costs > 2 weeks to undo needs an ADR *and* a rollback plan.
- **Decision log cadence**: ADRs written in the PR that implements them; monthly index review.
- **Disagree and commit**: dissent recorded in the ADR's "alternatives/dissent" section, then executed
  fully. Recorded dissent is how organisations stay honest without slowing down.

## 3. Architecture description that stays true

Minimum viable blueprint (`docs/blueprint.md`):

1. Context diagram (who/what talks to Atlas, in/out of scope).
1. Container diagram (apps, services, datastores, broker, external providers).
1. Bounded contexts + context map with relationship types.
1. Data ownership table: table → single writer service → consumers.
1. Critical journeys with latency budget per hop.
1. Deployment topology + environments + failure domains.
1. NFR table and the current measured values.
1. Deliberate non-goals with "revisit when …".

Then make it *self-enforcing* (fitness functions), or it is fiction within a quarter:

- dependency rules in ESLint/dependency-cruiser (no cross-module deep imports)
- event schema compatibility check in CI
- contract tests between services
- "single writer per table" lint/check on migrations (grep for foreign table writes)
- tenant-leak suite, authz matrix test, latency budget check in load tests

## 4. Evolution patterns (with when-to-use)

| Pattern                         | Use when                                 | Danger                                                  |
| ------------------------------- | ---------------------------------------- | ------------------------------------------------------- |
| Strangler fig                   | replacing a live component incrementally | two paths alive forever if the old one is never deleted |
| Branch by abstraction           | changing an implementation under callers | abstraction leaks, then freezes                         |
| Expand/contract (schema)        | any breaking schema change               | skipping the backfill verification                      |
| Dark launch / shadow            | validating a new path on real traffic    | shadow writes with side effects (guard them!)           |
| Feature flags                   | rollout + kill switch                    | flags never removed = permanent complexity              |
| Event versioning + dual publish | consumer migration                       | forgetting the removal date                             |
| Modularisation → extraction     | proven seam + org need                   | extracting for résumé, not for reasons                  |

## 5. Capacity & cost model (one page, numbers you defend)

```
traffic (rps, peak factor) → CPU per request (measured) → pods → DB connections → DB instance class
→ queue depth/partitions → storage growth/month → cost per component → cost per 1k requests
```

Do it for 1×, 10×, 100×; name the **first** limiting factor at each step and its fix cost. That table
is the single most convincing artefact in a senior/architect interview.

## 6. Reliability engineering

- Error budget policy written down: what you stop shipping when the budget is exhausted.
- Failure mode analysis per journey (FMEA-lite): what fails, blast radius, detection, mitigation, owner.
- Game days: kill the broker, kill the DB primary, expire the cache, throttle the PSP. Write the COE.
- Backup/restore rehearsed with a date and a duration measurement (a backup you never restored is a hope).
- On-call: alert → runbook → mitigation; every alert has an owner and a "what to do" line, or it is noise.

## 7. Team & process (Conway is not optional)

- Stream-aligned team per bounded context; platform team owns `libs/`, `infra/`, paved road.
- Cognitive load budget: a service a team cannot hold in their head will rot. Split or merge honestly.
- Enabling team pattern: the architect pairs, writes the first ADR, then hands ownership over.
- Hiring/levelling signal: what the org can build without you. Measure by "how many decisions were
  made last quarter without escalating".

## 8. Governance that enables

- Paved road (golden path): generator for new service with config, logging, telemetry, health, CI, Dockerfile.
- Guardrails in CI, not review meetings. If it is not automated, it is a preference.
- Exceptions: time-boxed ADR with an owner and a review date. No permanent exceptions.
- Tech radar: adopt / trial / hold / retire, updated quarterly, with reasons.
- Build-vs-buy: TCO over 3 years, exit cost, data residency, licence risk, team's ability to operate it.

## 9. Leadership behaviours that actually get graded

- Write the one-pager that ends the meeting; the person who can compress the problem wins.
- Say "no" with a number and a revisit trigger, never with taste.
- Make your reasoning inspectable: options, criteria, trade-offs, dissent, decision.
- Grow reviewers: ask questions that teach instead of verdicts that end discussion.
- Own the incident publicly, fix the system privately, and write the COE that prevents the repeat.
- Leave behind: blueprint, ADRs, runbooks, fitness functions, and one successor who does not need you.

## 10. Architect interview format you should expect

1. Design a system (10–15 min) → they probe consistency, failure, rollout, cost.
1. "Tell me about a decision you reversed and why" → tests intellectual honesty.
1. "Your team wants X, you think it is wrong" → tests influence without authority.
1. "Here is our architecture diagram, critique it" → tests pattern literacy + tact.
1. Numbers round: availability, capacity, latency budget, error budget math.
   Prepare one 5-minute story per bullet. Stories with numbers beat opinions every time.
