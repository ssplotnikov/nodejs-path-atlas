# apps/worker-scheduler

**Introduced at stage:** 4

Singleton background driver: outbox relay, cron jobs, DLQ replay scheduling, projection refresh. Never runs in the API process.

## Rules

- Bootstrap only in `src/main.ts`; wiring only in `src/app.module.ts`.
- No business rules here. If you are writing an `if` about the domain, it belongs in a service.
- Every outbound call: explicit timeout, bounded retry, trace propagation.
- `/health/live` (no dependencies) and `/health/ready` (dependencies + draining flag).

## TODO(you)

- [ ] `src/main.ts` (write it yourself — see the checklist inside)
- [ ] `src/app.module.ts` wiring
- [ ] decide the responsibility boundary and write it into this README
