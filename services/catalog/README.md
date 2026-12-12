# catalog service

**Bounded context:** Catalog  ·  **Introduced at:** stage 2
**Role in one sentence:** owns product, sku, price window, category, media reference.

## Data ownership

This service is the **single writer** of:

```
product, sku, price window, category, media reference
```

No other service may write these tables. Others read via events or this service's public API.
If you need a join across contexts, you need a read model — not a cross-service query.

## Events

**Publishes**

```
catalog.product.published, catalog.price.changed, catalog.product.archived
```

**Consumes**

```
inventory.stock.depleted
```

Envelope rules (docs/02 §5): `eventId`, `occurredAt`, `correlationId`, `causationId`, `tenantId`,
`schemaVersion`. Consumers dedupe on `eventId`. Publish through the outbox, never directly.

## SLOs

```
product list p99 ≤ 150 ms at 200 rps; price read p99 ≤ 30 ms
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
- [ ] runbook (docs/runbooks/catalog.md) before the first alert exists
