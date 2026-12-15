// services/audit/src/modules/retention/domain/events/retention-policy.events.ts
// WHAT      Domain events emitted by RetentionPolicy (facts, past tense).
// WHY HERE  domain/events: events are domain language; the outbox maps them to envelopes.
// WHY NOT   broker payload shapes here: wire format lives in libs/contracts; this is the domain fact.
// RULES     past tense names, immutable fields, aggregateId + occurredAt, no behavior.
// TODO(you) define RetentionPolicy events; publish via outbox in the same tx (step 31).

export interface RetentionPolicyCreated {
  readonly aggregateId: string;
  readonly tenantId: string;
  readonly occurredAt: string;
}
