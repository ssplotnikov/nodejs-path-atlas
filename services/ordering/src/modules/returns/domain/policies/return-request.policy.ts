// services/ordering/src/modules/returns/domain/policies/return-request.policy.ts
// WHAT      Business policy for ReturnRequest (eligibility, limits, pricing rules).
// WHY HERE  domain/policies adds cross-aggregate decision functions, pure and unit-testable.
// WHY NOT   inside the entity: mixes aggregate invariants with cross-aggregate rules.
// RULES     pure function: inputs -> decision, no I/O, no Clock inline; throw DomainError on reject.
// TODO(you) define the rule and its table-driven tests.

export function returnrequestPolicy(input: unknown): boolean {
  void input;
  throw new Error("TODO(you): implement returnrequestPolicy");
}
