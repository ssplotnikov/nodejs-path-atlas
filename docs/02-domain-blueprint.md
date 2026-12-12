# 02 — Domain blueprint: "Atlas"

Atlas is a **multi-tenant B2B commerce & logistics platform**. Companies (tenants) sell to their
own buyers; Atlas handles catalog, ordering, fulfillment, payments, notifications, analytics.

We deliberately borrow:

- **Amazon** — order/fulfillment lifecycle, working-backwards docs, operational rigour.
- **Meta** — social feed of activity events, notification fan-out, experimentation/flags.
- **Oracle** — enterprise data discipline: RBAC, audit, migrations, multi-tenancy, reporting.

______________________________________________________________________

## 1. Ubiquitous language (write this on the wall)

| Term           | Meaning                                                            | Notes                                                             |
| -------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------- |
| Tenant         | A company using Atlas                                              | Isolation boundary for data, quotas, billing                      |
| Workspace      | Sub-unit inside a tenant (team/brand/region)                       | Optional scoping level                                            |
| Member         | A human user belonging to a tenant                                 | Has roles; can be in many tenants                                 |
| Principal      | Authenticated actor: member, service, or API key                   | AuthZ subject                                                     |
| Buyer          | The tenant's customer (end consumer of the tenant)                 | *Not* an Atlas user                                               |
| Product        | Sellable item definition                                           | Owned by Catalog                                                  |
| SKU            | Concrete variant of a product                                      | Unique per tenant                                                 |
| Price          | Amount + currency + validity window                                | Money = integer minor units                                       |
| Inventory      | Quantity available at a location                                   | Reservation/commit lifecycle                                      |
| Cart           | Draft intent to buy                                                | No invariants worth persisting long                               |
| Order          | Committed commercial agreement                                     | Aggregate root, immutable-ish after placement                     |
| Order Line     | Item + qty + unit price snapshot                                   | Price snapshot prevents retroactive edits                         |
| Fulfillment    | Physical/logical delivery process for an order                     | Can split into shipments                                          |
| Shipment       | Parcel/consignment with tracking                                   | Owned by Fulfillment                                              |
| Payment        | Attempt to move money for an order                                 | Never mutate; new attempt = new record                            |
| Invoice        | Billing document for a tenant (SaaS side) or buyer (commerce side) | Two different things — name them `TenantInvoice` / `BuyerInvoice` |
| Refund         | Reversal of a captured payment (full/partial)                      | Net of fees policy                                                |
| Subscription   | Recurring plan for a tenant (SaaS billing)                         | Quota source                                                      |
| Quota          | Limit on usage (orders/month, API calls)                           | Enforced at edge + service                                        |
| Notification   | Message to a member/buyer over a channel                           | Preferences + templates + delivery attempts                       |
| Activity Event | Immutable fact of something that happened                          | Feeds, analytics, notifications                                   |
| Audit Entry    | Who did what, when, from where, with what result                   | Append-only, compliance                                           |
| Experiment     | A/B assignment for a feature                                       | Deterministic hashing on subject id                               |
| Feature Flag   | Runtime switch, per tenant/percentage                              | Kill-switch for rollouts                                          |

**Rule:** one term = one meaning across code, docs, DB, and events. If two contexts need different
meanings (e.g. "Order" in Ordering vs "Order" in Analytics), that is a *translation*, not a shared model.

______________________________________________________________________

## 2. Bounded contexts

Ordered by stability (stable ones first). Each BC = one module in stages 1–4, one service in stage 5+.

| #   | BC                              | Owns (writes)                                           | Responsibility                                | Key invariants                                                                            |
| --- | ------------------------------- | ------------------------------------------------------- | --------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 1   | **Identity & Access**           | member, credential, role, permission, session           | authN, authZ policy, tenant membership        | unique email per tenant; roles resolve to permission set; no self-escalation              |
| 2   | **Tenancy & Billing**           | tenant, workspace, subscription, quota, tenant invoice  | tenant lifecycle, plans, quotas, SaaS money   | one active subscription per tenant; quota never over-consumed silently                    |
| 3   | **Catalog**                     | product, SKU, price, media ref, category                | sellable things + pricing                     | SKU unique per tenant; price windows do not overlap                                       |
| 4   | **Inventory**                   | stock level, reservation                                | availability & reservations                   | available = on_hand − reserved; never negative                                            |
| 5   | **Ordering**                    | cart (ephemeral), order, order line, order status       | commit intent → order, cancel, return request | total = Σ(lines) − discounts + tax; state machine only forward with allowed transitions   |
| 6   | **Fulfillment**                 | fulfillment, shipment, tracking                         | split order into shipments, track delivery    | shipment qty ≤ order line qty                                                             |
| 7   | **Payments**                    | payment attempt, refund, payout (out of scope v1)       | money movement, idempotency, reconciliation   | one capture per intent; sum(refunds) ≤ captured; every attempt has idempotency key        |
| 8   | **Notifications**               | template, preference, delivery attempt                  | fan-out to email/SMS/webhook/in-app           | one delivery per (event, channel, recipient) unless retried; opt-out respected absolutely |
| 9   | **Analytics & Experimentation** | read models, experiment assignment, metric daily rollup | reporting, A/B, funnels                       | read-only over other BCs' events; never a write authority                                 |
| 10  | **Audit & Compliance**          | audit entry, retention policy, erasure request          | forensic trail, GDPR delete, legal hold       | append-only; no update/delete API; erasure leaves tombstone + proof                       |

### Supporting (platform) capabilities — not business BCs

config, logging, tracing, messaging, resilience, feature flags, testing kit, shared kernel.
They live in `libs/` and must stay **domain-free** (no `Order` type in a platform lib).

______________________________________________________________________

## 3. Context map (relationships)

```
            ┌──────────────────────────┐
            │ Identity & Access (CORE) │◄──── all BCs verify tokens/policies
            └────────────┬─────────────┘
                         │ membership, permissions (sync, cached)
            ┌────────────▼─────────────┐
            │ Tenancy & Billing        │──► quota events, plan changes
            └────────────┬─────────────┘
                         │
   ┌──────────┬──────────┴─────────┬──────────────┐
   ▼          ▼                    ▼              ▼
Catalog ◄── Inventory          Ordering ──────► Payments
   ▲          ▲                    │              │
   │          │                    │ order.*      │ payment.*
   └──────────┴─────────────┬──────┴──────────────┘
                            ▼
                     Fulfillment ── shipment.* ──► Notifications
                            │                          ▲
   Analytics (consumer of all events) ─────────────────┤
   Audit (consumer of all events + own writes) ────────┘
```

Relationship types to name explicitly in your ADRs:

- Identity → everyone: **conformist** (others accept its token format).
- Ordering → Catalog: **customer/supplier**, upstream Catalog, ACL on Ordering side (price snapshot).
- Ordering → Payments: **customer/supplier** over events; Payments never reads Ordering's DB.
- Notifications: **anti-corruption layer** — it translates events into its own template model.
- Analytics: **separate ways** — it may lag; nobody waits for it.
- Audit: **conformist consumer**, but with its own retention rules.

______________________________________________________________________

## 4. Aggregates and consistency boundaries

One aggregate = one transaction = one consistency boundary. Cross-aggregate consistency = eventual,
via events. This single rule prevents most distributed-system pain later.

| Aggregate         | Root                          | Inside (same tx)                                | Outside (eventual)                         |
| ----------------- | ----------------------------- | ----------------------------------------------- | ------------------------------------------ |
| `Member`          | Member                        | credentials, role assignments                   | audit, notifications                       |
| `Tenant`          | Tenant                        | plan, quota counters                            | invoices, usage rollups                    |
| `Product`         | Product                       | SKUs, price windows                             | search index, analytics                    |
| `StockLevel`      | StockLevel (per sku+location) | qty, reservations                               | order confirmation                         |
| `Order`           | Order                         | lines, price snapshot, status, address snapshot | fulfillment, payment, notifications, audit |
| `Fulfillment`     | Fulfillment                   | shipments, tracking refs                        | notifications, analytics                   |
| `PaymentIntent`   | PaymentIntent                 | attempts, capture, refunds                      | ledger, notifications, audit               |
| `Invoice`         | Invoice                       | lines, totals                                   | payment, accounting export                 |
| `NotificationJob` | NotificationJob               | attempts, channel state                         | analytics                                  |
| `AuditEntry`      | AuditEntry                    | payload + hash chain                            | — (terminal)                               |

**Invariant checklist per aggregate** — write these as tests, they *are* your domain tests:

1. Order total is recomputable from lines and never negative.
1. Order status transitions: `draft → placed → paid → fulfilled → shipped → delivered`;
   `cancel` allowed from `placed|paid` only; `return` from `delivered`.
1. Refunds never exceed captured amount (aggregate `PaymentIntent` guards it).
1. Stock never goes negative; reservation either expires or converts to commit.
1. Notification for (event id, recipient, channel) is created at most once.
1. Audit entry hash chain verifies (tamper-evident).

______________________________________________________________________

## 5. Domain event catalogue (v1)

Naming: `<context>.<entity>.<past-tense-verb>` (e.g. `ordering.order.placed`). Version in payload
`schemaVersion`, additive-only changes within a major version.

| Event                                          | Producer      | Main consumers                                         | Payload keys (minimum)                                                                  |
| ---------------------------------------------- | ------------- | ------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| `identity.member.invited`                      | Identity      | Notifications, Audit                                   | tenantId, memberId, email, role                                                         |
| `identity.session.created`                     | Identity      | Audit                                                  | memberId, ip, ua, result                                                                |
| `tenancy.tenant.quota.exceeded`                | Tenancy       | Notifications, Analytics, Audit                        | tenantId, quota, used, limit                                                            |
| `catalog.product.published`                    | Catalog       | Analytics, Search projection                           | tenantId, productId, sku count                                                          |
| `catalog.price.changed`                        | Catalog       | Analytics, Pricing cache invalidation                  | tenantId, sku, old, new, currency                                                       |
| `inventory.stock.reserved`                     | Inventory     | Ordering                                               | sku, qty, reservationId, expiresAt                                                      |
| `inventory.stock.depleted`                     | Inventory     | Notifications, Catalog                                 | sku, tenantId                                                                           |
| `ordering.order.placed`                        | Ordering      | Payments, Fulfillment, Notifications, Analytics, Audit | orderId, tenantId, buyerId, total, currency, lines[]                                    |
| `ordering.order.cancelled`                     | Ordering      | Payments (refund), Inventory (release), Notifications  | orderId, reason                                                                         |
| `ordering.order.return_requested`              | Ordering      | Fulfillment, Payments, Notifications                   | orderId, lineIds, reason                                                                |
| `payments.payment.authorized`                  | Payments      | Ordering                                               | orderId, amount, provider ref                                                           |
| `payments.payment.captured`                    | Payments      | Ordering, Notifications, Analytics                     | orderId, amount                                                                         |
| `payments.payment.failed`                      | Payments      | Ordering, Notifications                                | orderId, code, retryable                                                                |
| `payments.refund.completed`                    | Payments      | Ordering, Billing, Notifications                       | orderId, amount                                                                         |
| `fulfillment.shipment.dispatched`              | Fulfillment   | Notifications, Analytics                               | shipmentId, tracking, carrier                                                           |
| `fulfillment.shipment.delivered`               | Fulfillment   | Ordering, Notifications                                | shipmentId, deliveredAt                                                                 |
| `notifications.message.delivered` / `.bounced` | Notifications | Analytics, Audit, Identity (bounce suppression)        | messageId, channel, recipientHash                                                       |
| `* . * . *` (all)                              | all           | Audit, Analytics                                       | plus envelope: eventId, occurredAt, correlationId, causationId, tenantId, schemaVersion |

**Envelope rules** (non-negotiable, they save you in stage 5):

- `eventId` (uuid) → dedupe key everywhere.
- `correlationId` → flows from HTTP request through every hop; `causationId` → the triggering event.
- `tenantId` always present → tenant-scoped consumers and audit.
- PII minimised: hash or omit emails; consumers fetch details by id when needed.
- No internal entity dumps: events are *facts*, not state snapshots (except explicit snapshot events).

______________________________________________________________________

## 6. Commands vs events (say the difference out loud)

- **Command**: `PlaceOrder`, `CancelOrder`, `CapturePayment`, `RefundPayment`, `InviteMember`.
  Imperative, one handler, may be rejected, comes from the edge or a saga.
- **Event**: `ordering.order.placed`. Past tense, many consumers, never rejected, may be replayed.

Teaching consequence: commands get validation + authz + idempotency keys; events get schema
versioning + replay safety.

______________________________________________________________________

## 7. Key user journeys (these become your e2e tests and SLOs)

**J1 — Browse & place order**

1. Buyer lists products (Catalog read model, cache-aside, p99 < 150 ms).
1. Adds to cart, submits `PlaceOrder` with idempotency key.
1. Ordering: validates tenant/quota/authz → snapshots prices → writes Order + outbox in one tx.
1. `order.placed` → Payments creates intent; Inventory reserves; Notifications sends confirmation.
1. Order becomes `placed`; UI polls/streams status.

**J2 — Payment & fulfillment**
Payment authorized+captured → `order.paid` → Fulfillment splits into shipments → `shipment.dispatched`
→ Notifications with tracking. Failure of any hop must not corrupt Order state; compensation via saga.

**J3 — Cancel & refund**
Buyer cancels from `placed|paid` → Ordering cancels → Inventory releases → Payments refunds (idempotent,
partial allowed) → Notifications informs → Audit records every transition.

**J4 — Tenant onboarding**
Sign-up → tenant created → owner member → default workspace → subscription (trial) → first product →
quota counters initialised. This journey is your stage-3 tenancy exam.

**J5 — Ops journey (no user)**
Alert: order placement p99 > 1 s for one tenant → trace shows locked rows → find hot SKU → mitigation
documented in runbook. This journey is your stage-6 exam.

______________________________________________________________________

## 8. Deliberate out-of-scope for v1 (write these down — architects say no)

- Real money movement / PCI card storage (use a fake PSP with realistic failure modes).
- Global search relevance, recommendations, ML.
- Real-time chat, mobile apps, public API marketplace.
- Multi-region active-active (design for it in stage 7, do not build it).
- Payouts to sellers, tax engine, complex promotions engine.

Each "no" gets one line in the blueprint with a "revisit when …" trigger. That is how real teams
avoid scope creep while keeping the door open.
