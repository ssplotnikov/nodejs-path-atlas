# notifications service

**Bounded context:** Notifications  ·  **Introduced at:** stage 4
**Role in one sentence:** owns template, preference, suppression list, delivery attempt.

## Data ownership

This service is the **single writer** of:

```
template, preference, suppression list, delivery attempt
```

No other service may write these tables. Others read via events or this service's public API.
If you need a join across contexts, you need a read model — not a cross-service query.

## Events

**Publishes**

```
notifications.message.delivered, notifications.message.bounced
```

**Consumes**

```
ordering.order.placed, ordering.order.cancelled, payments.payment.captured, fulfillment.shipment.dispatched, identity.member.invited, tenancy.tenant.quota.exceeded
```

Envelope rules (docs/02 §5): `eventId`, `occurredAt`, `correlationId`, `causationId`, `tenantId`,
`schemaVersion`. Consumers dedupe on `eventId`. Publish through the outbox, never directly.

## SLOs

```
event → first delivery attempt p99 ≤ 60 s; at-least-once, deduplicated per (event, recipient, channel)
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
- [ ] runbook (docs/runbooks/notifications.md) before the first alert exists
