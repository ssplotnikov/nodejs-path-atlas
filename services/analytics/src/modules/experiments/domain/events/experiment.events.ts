// services/analytics/src/modules/experiments/domain/events/experiment.events.ts
// WHAT      Domain events emitted by Experiment (facts, past tense).
// WHY HERE  domain/events: events are domain language; the outbox maps them to envelopes.
// WHY NOT   broker payload shapes here: wire format lives in libs/contracts; this is the domain fact.
// RULES     past tense names, immutable fields, aggregateId + occurredAt, no behavior.
// TODO(you) define Experiment events; publish via outbox in the same tx (step 31).

export interface ExperimentCreated {
  readonly aggregateId: string;
  readonly tenantId: string;
  readonly occurredAt: string;
}
