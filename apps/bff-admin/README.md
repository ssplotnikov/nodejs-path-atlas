# apps/bff-admin

**Introduced at stage:** 5

Internal ops composition (tenant admins, support). Every action here is audited; no direct DB access.

## Rules

- Bootstrap only in `src/main.ts`; wiring only in `src/app.module.ts`.
- No business rules here. If you are writing an `if` about the domain, it belongs in a service.
- Every outbound call: explicit timeout, bounded retry, trace propagation.
- `/health/live` (no dependencies) and `/health/ready` (dependencies + draining flag).

## TODO(you)

- [ ] `src/main.ts` (write it yourself — see the checklist inside)
- [ ] `src/app.module.ts` wiring
- [ ] decide the responsibility boundary and write it into this README
