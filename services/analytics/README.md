# analytics service

**Bounded context:** Analytics & Experimentation  ·  **Introduced at:** stage 6
**Role in one sentence:** owns read models, daily metric rollups, experiment assignments (NO write authority elsewhere).

## Data ownership

This service is the **single writer** of:

```
read models, daily metric rollups, experiment assignments (NO write authority elsewhere)
```

No other service may write these tables. Others read via events or this service's public API.
If you need a join across contexts, you need a read model — not a cross-service query.

## Events

**Publishes**

```
analytics.experiment.exposure (internal)
```

**Consumes**

```
all domain events (read-only projections)
```

Envelope rules (docs/02 §5): `eventId`, `occurredAt`, `correlationId`, `causationId`, `tenantId`,
`schemaVersion`. Consumers dedupe on `eventId`. Publish through the outbox, never directly.

## SLOs

```
projection lag p99 ≤ 5 min; dashboards stale-but-labeled
```

Alerts must reference these numbers, and the runbook must say what to do when they burn.

## Layout

```
src/
  main.ts                 # TODO(you): bootstrap only
  app.module.ts           # composition root
  config/                 # env -> typed config, validated at boot
  bootstrap/              # telemetry init, global pipes/filters, shutdown hooks
  modules/<capability>/   # vertical slices
    api/                  # controllers, DTOs, mappers, guards  (no business rules)
    application/          # use-cases, ports, event handlers    (transaction boundary)
    domain/               # entities, value objects, policies    (no npm imports)
    infrastructure/       # ORM adapters, clients, outbox        (no decisions)
  shared/                 # in-service only: tenancy context, authz helpers, error mapping
migrations/               # forward-only, reviewed
test/unit | test/integration
```

## TODO(you)

- [ ] `main.ts` — create app, register global validation pipe + exception filter, health endpoints, graceful shutdown
- [ ] `config/env.schema.ts` — schema + typed accessor; app must refuse to start on invalid config
- [ ] first use-case with an explicit transaction boundary
- [ ] module README: ports in/out, invariants, and the tests that prove them
- [ ] runbook (docs/runbooks/analytics.md) before the first alert exists
