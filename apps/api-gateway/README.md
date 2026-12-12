# apps/api-gateway

**Introduced at stage:** 5

Edge: routing, authN at the door, tenant resolution, rate limiting, request budget. No business logic, no DB.

## Rules

- Bootstrap only in `src/main.ts`; wiring only in `src/app.module.ts`.
- No business rules here. If you are writing an `if` about the domain, it belongs in a service.
- Every outbound call: explicit timeout, bounded retry, trace propagation.
- `/health/live` (no dependencies) and `/health/ready` (dependencies + draining flag).

## TODO(you)

- [ ] `src/main.ts` (write it yourself — see the checklist inside)
- [ ] `src/app.module.ts` wiring
- [ ] decide the responsibility boundary and write it into this README
