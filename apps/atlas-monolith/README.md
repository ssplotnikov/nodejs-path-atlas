# apps/atlas-monolith

**Introduced at stage:** 1–4

THE product until stage 5: modular monolith with every bounded context inside. Extracted later via strangler.

## Rules

- Bootstrap only in `src/main.ts`; wiring only in `src/app.module.ts`.
- No business rules here. If you are writing an `if` about the domain, it belongs in a service.
- Every outbound call: explicit timeout, bounded retry, trace propagation.
- `/health/live` (no dependencies) and `/health/ready` (dependencies + draining flag).

## TODO(you)

- [ ] `src/main.ts` (write it yourself — see the checklist inside)
- [ ] `src/app.module.ts` wiring
- [ ] module: identity
- [ ] module: tenancy
- [ ] module: catalog
- [ ] module: ordering
- [ ] module: payments
- [ ] module: notifications
- [ ] module: audit
- [ ] module: analytics
