// services/payments/src/modules/refunds/domain/events/refund.events.ts
// WHAT      Domain events emitted by Refund (facts, past tense).
// WHY HERE  domain/events: events are domain language; the outbox maps them to envelopes.
// WHY NOT   broker payload shapes here: wire format lives in libs/contracts; this is the domain fact.
// RULES     past tense names, immutable fields, aggregateId + occurredAt, no behavior.
// TODO(you) define Refund events; publish via outbox in the same tx (step 31).

export interface RefundCreated {
  readonly aggregateId: string;
  readonly tenantId: string;
  readonly occurredAt: string;
}
