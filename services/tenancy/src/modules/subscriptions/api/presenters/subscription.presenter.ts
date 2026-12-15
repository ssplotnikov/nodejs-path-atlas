// services/tenancy/src/modules/subscriptions/api/presenters/subscription.presenter.ts
// WHAT      presentSubscription(): maps a use-case result to the response shape.
// WHY HERE  api/presenters: response shape is a transport decision, not a domain decision.
// WHY NOT   returning entities: leaks internal fields and couples clients to model changes.
// RULES     explicit field list; no business logic; never include secrets/internal ids.
// TODO(you) map the fields needed by the client.

export function presentSubscription(result: unknown): unknown {
  void result;
  throw new Error("TODO(you): implement presentSubscription");
}
