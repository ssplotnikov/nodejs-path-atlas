# 05 — Engineering practices (how big companies actually work)

These are process habits, not ceremonies. Each rule states what it prevents.

______________________________________________________________________

## 1. Working backwards (Amazon) — decide before you build

Before stage N's code, write a **PR/FAQ**: a one-page press release ("Atlas now lets a tenant
split an order into shipments") and 5–8 FAQs a skeptical reader would ask (cost? failure? who
owns it? what if the broker dies?). If you cannot write the press release, the feature is not
understood yet.

Then a **one-page design doc**: problem, constraints, 2–3 options with trade-offs, decision,
blast radius, rollout, rollback, metrics that prove success, out-of-scope. Cap it at one page —
longer means unclear thinking.

## 2. RFC + decision record (Meta/Oracle style, pragmatic version)

```
docs/rfc/NNNN-title.md         # proposal, open for comment 48h
docs/adr/NNNN-title.md         # the decision, immutable once accepted
```

- RFC lists alternatives and explicitly says what would change your mind.
- ADR is short: context → decision → alternatives → consequences (good AND bad) → status.
- Reversal = new ADR that supersedes the old one. Never edit history.
- One-way doors (data model, tenant model, event schema) get an ADR before code. Two-way
  doors (a library, a folder name) do not — decide and move on.

## 3. Code review that catches real problems

Reviewer asks, in order:

1. **Correctness** — invariants, authz path, transaction boundaries, idempotency, error paths.
1. **Blast radius** — what breaks for other tenants/consumers if this is wrong?
1. **Operability** — logs, metrics, trace, alert, rollback. Can I debug this at 3 a.m.?
1. **Tests** — does a test fail if I delete this logic? (Mutation-style thinking.)
1. **Readability** — names, one-sentence function purpose, no dead code.
1. **Performance** — N+1, unbounded query, missing index, sync loop with `await`.
1. **Style** — automated; a human should never comment on formatting.

PR hygiene: < 400 changed lines, one concern, self-reviewed, description = problem → approach →
risk → how verified. Squash to a meaningful message; no "fix", "wip", "final2".

Severity labels used in this repo: `blocker` (data/security/outage), `major` (correctness debt),
`minor` (readability), `nit`. Only blocker/major require rework before merge.

## 4. Definition of done (per change)

- [ ] Behaviour tested at the lowest useful layer + one journey-level test if user-visible
- [ ] Failure modes: timeout, duplicate, retry, partial write, broker down — at least considered,
  ideally asserted
- [ ] Observability: structured log + metric + span on new paths
- [ ] Migration reviewed (forward-only, backwards compatible, rollback plan)
- [ ] Contract change? versioned + dual-write/dual-read window documented
- [ ] ADR or doc updated
- [ ] Feature flag/rollout plan for anything user-visible; kill-switch identified

## 5. Git workflow

- `main` always deployable; nothing is committed straight to `main`.
- Branch = `stage-NN-topic` (curriculum) or `feat|fix|chore/short-slug` (normal work).
- Conventional Commits; the body explains *why* and the trade-off.
- Tag each finished stage `stage-01-nest-core` … → your repo becomes a portfolio timeline.
- Rebase before merge; no merge bubbles; no huge PRs "to save time" (they cost more).
- When a change must land under pressure: still a branch, still a test, still a rollback note.

## 6. Incidents and learning (the part most learners skip)

- **COE** (correction of error) / postmortem: timeline, impact (users, tenants, minutes), detection,
  root cause, 5-whys, contributing factors, action items with owners and dates.
- Blameless: fix the system, not the person. But **write it down** — an undocumented incident is an
  incident you will repeat.
- This repo: break your own stage-4 consumer on purpose (poison message, broker down, duplicate
  burst), then write the COE. Debugging stories are interview gold.

## 7. Documentation that survives

- Module README: purpose, owned data, incoming/outgoing events, SLOs, runbook link, owner.
- `docs/journal/NN.md`: date, goal, what broke, the exact error, hypothesis, fix, number
  (before/after latency), lesson. 10 lines per session; never skip.
- Runbook per alert: symptom → check → mitigate → escalate. Written before the alert fires.
- Changelog per service for API/event changes; deprecation dates are real dates.

## 8. Security hygiene as a habit, not a phase

- Threat model per stage 3+ (STRIDE-lite: spoofing, tampering, repudiation, info disclosure, DoS,
  elevation). 8 risks max, each with mitigation + test.
- Input is hostile: validate at the edge, re-validate in the use-case for business limits.
- Least privilege: DB users per service, no superuser in app config, IAM scoped per resource.
- Secrets: never in git, never in logs, rotated, scoped; local `.env` only for dev with fake creds.
- Dependencies: lockfile committed, automated PRs, `audit` gate in CI, pin majors deliberately.
- PII: classify fields (public/internal/personal/sensitive), redact in logs, hashed where possible,
  erasure path designed from day one (crypto-shredding for append-only logs).

## 9. Communication habits of architects

- Numbers over adjectives: "p99 850 ms at 200 rps" not "a bit slow".
- Write the decision down *while* it is being made; memory is a bad ADR store.
- Say "I don't know, here's how I'd find out" — cheapest credibility you can buy.
- Give a deadline to every open question; undated TODOs are lies.
- When you disagree with a decision that is already made: raise once, in writing, with evidence,
  then *disagree and commit*. Silent sabotage is the most expensive behaviour in a big org.
