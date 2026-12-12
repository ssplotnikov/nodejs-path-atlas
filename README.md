# nodejs-path-atlas

A **training ground** that looks and behaves like an engineering org at Amazon / Meta / Oracle.
One project, grown in stages — from "what is DI" to "I own the architecture of a distributed
platform". No business code is pre-written: you build every layer yourself, guided by the specs here.

**Domain:** *Atlas* — a multi-tenant B2B commerce & logistics platform (orders, fulfillment,
payments, notifications, analytics), the kind of system that exists inside large companies.

Why this domain: it is boringly real. It forces multi-tenancy, RBAC/ABAC, money correctness,
idempotency, async messaging, audit trails, SLOs — every hard problem an architect gets paid for.

**Exit goal is explicit:** a *middle / middle+ Backend Node.js (NestJS)* offer.

## Start here

| You want                                  | Open                                               |
| ----------------------------------------- | -------------------------------------------------- |
| To do the next concrete thing             | `docs/13-hands-on-steps.md`                        |
| To know what a folder/service is          | `docs/14-project-map.md`                           |
| To start infra + app correctly            | `docs/15-how-to-start.md`                          |
| The learning path and gates               | `docs/01-learning-path.md` + `docs/11-job-plan.md` |
| To understand why it is designed this way | `docs/10-why-this-architecture.md`                 |

```bash
pnpm install            # workspace deps
cp infra/local/.env.example infra/local/.env
pnpm infra:up           # postgres, redis, broker, jaeger, grafana, mailhog
```

## Repository map

| Path        | Purpose                                                                |
| ----------- | ---------------------------------------------------------------------- |
| `apps/`     | Runnable processes: monolith (stages 1–5), gateway, BFFs, workers, CLI |
| `services/` | Bounded-context services (skeletons now; used at stage 5)              |
| `libs/`     | Shared platform + contracts. Domain-free, versioned, minimal           |
| `tooling/`  | Lint, tsconfig, generators, verify script                              |
| `infra/`    | local compose, docker, k8s, helm, terraform                            |
| `tests/`    | Cross-package: e2e, contract, load, chaos, security                    |
| `ops/`      | SLOs, dashboards-as-code, alerts, on-call                              |
| `docs/`     | Curriculum, blueprint, map, steps, ADRs, runbooks                      |

## Documents

- `docs/01-learning-path.md` — 9 stages, beginner → architect, pitfalls per stage
- `docs/02-domain-blueprint.md` — bounded contexts, aggregates, events, invariants
- `docs/03-repo-architecture.md` — full folder tree + why every folder exists
- `docs/04-nestjs-layering-rules.md` — module anatomy, dependency law, DI/token rules
- `docs/05-practices.md` — working backwards, RFC/design doc, review, testing, git
- `docs/06-pitfalls.md` — catalogue of real Node/Nest/DB/messaging/distributed traps
- `docs/07-platform-infrastructure.md` — CI/CD, observability, security, cost
- `docs/08-architect-track.md` — NFRs, trade-offs, capacity, evolution, leadership
- `docs/10-why-this-architecture.md` — every choice vs its alternative + switch trigger
- `docs/11-job-plan.md` — 16-week plan to a middle/middle+ offer, gates, cut list
- `docs/12-interview-questions.md` — question bank L1→L5 with probes, red flags, grading
- `docs/13-hands-on-steps.md` — **numbered steps 1…54**, each with a "Prove it" command
- `docs/14-project-map.md` — what every folder/service/lib/infra file is and why
- `docs/15-how-to-start.md` — run order, every command, nginx, troubleshooting
- `docs/16-environment-variables.md` — every env var, what it does, and why the port is 5433
- `docs/adr/` — template + backlog of 22 decisions you must make yourself

> Rule of the repo: **you may not read the answer of a later stage before the current one is green.**
> Feel the pain first, then learn the cure.

## Definition of done (every stage)

- [ ] Tests at the level that matters (unit for logic, integration for wiring, contract across boundaries)
- [ ] Structured log + metric + trace span on every new I/O path
- [ ] Failure modes decided and written (timeout, duplicate, partial write, dependency down)
- [ ] ADR if a non-obvious trade-off was made
- [ ] Module README updated
- [ ] No secret, no `any`, no unhandled promise, no N+1