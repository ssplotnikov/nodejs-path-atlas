# docs index

Two entry points, pick by intent:

- **Doing work now?** → `13-hands-on-steps.md` (numbered steps 1…54, each with a "Prove it" command).
- **Forgot what a thing is?** → `14-project-map.md` (every folder, service, lib, infra file).

Reading order for understanding, worst-first:

1. **01-learning-path** — the curriculum; stages with exit criteria.
1. **02-domain-blueprint** — what the business actually is.
1. **03-repo-architecture** — where files go and why.
1. **04-nestjs-layering-rules** — how a Nest app is cut into layers.
1. **05-practices** — how big-company engineering works day to day.
1. **06-pitfalls** — read before each stage, re-read after debugging.
1. **07-platform-infrastructure** — runtime, CI/CD, observability, security.
1. **08-architect-track** — what changes when you become the architect.
1. **10-why-this-architecture** — why each choice, what was rejected, when to revisit.
1. **11-job-plan** — the timeboxed path to an actual offer.
1. **12-interview-questions** — self-test L1→L5 with probes and red flags.
1. **13-hands-on-steps** — the executable plan.
1. **14-project-map** — the inventory.
1. **15-how-to-start** — start order (infra → migrate → app → edge), nginx, troubleshooting table.
1. **adr/** — template + 22 decisions you must make yourself.

Conventions:

- `Stage` — a unit of learning with exit criteria.
- `BC` — bounded context.
- `[you]` / `[stub]` / `[cfg]` / `[doc]` — markup used in `14` for who owns the file.
- If you cannot justify a folder's existence in `14`, delete the folder.
