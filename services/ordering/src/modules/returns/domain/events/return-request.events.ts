// services/ordering/src/modules/returns/domain/events/return-request.events.ts
// WHAT      Domain events emitted by ReturnRequest (facts, past tense).
// WHY HERE  domain/events: events are domain language; the outbox maps them to envelopes.
// WHY NOT   broker payload shapes here: wire format lives in libs/contracts; this is the domain fact.
// RULES     past tense names, immutable fields, aggregateId + occurredAt, no behavior.
// TODO(you) define ReturnRequest events; publish via outbox in the same tx (step 31).

export interface ReturnRequestCreated {
  readonly aggregateId: string;
  readonly tenantId: string;
  readonly occurredAt: string;
}
