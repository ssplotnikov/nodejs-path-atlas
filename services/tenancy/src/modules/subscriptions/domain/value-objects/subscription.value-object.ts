// services/tenancy/src/modules/subscriptions/domain/value-objects/subscription.value-object.ts
// WHAT      SubscriptionId / value objects (immutable, validated on construction).
// WHY HERE  domain/value-objects: tiny immutable types that make invalid values unrepresentable.
// WHY NOT   raw strings/numbers everywhere: validation repeats and bugs live at boundaries.
// RULES     validate in the factory, no public constructor, equality by value.
// TODO(you) list the VOs for Subscription and implement them.

export class SubscriptionId {
  private constructor(readonly value: string) {}

  static of(value: string): SubscriptionId {
    void value;
    throw new Error("TODO(you): implement SubscriptionId.of validation");
  }
}
