// services/tenancy/src/modules/subscriptions/domain/policies/subscription.policy.ts
// WHAT      Business policy for Subscription (eligibility, limits, pricing rules).
// WHY HERE  domain/policies adds cross-aggregate decision functions, pure and unit-testable.
// WHY NOT   inside the entity: mixes aggregate invariants with cross-aggregate rules.
// RULES     pure function: inputs -> decision, no I/O, no Clock inline; throw DomainError on reject.
// TODO(you) define the rule and its table-driven tests.

export function subscriptionPolicy(input: unknown): boolean {
  void input;
  throw new Error("TODO(you): implement subscriptionPolicy");
}
