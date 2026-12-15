// services/payments/src/modules/refunds/domain/value-objects/refund.value-object.ts
// WHAT      RefundId / value objects (immutable, validated on construction).
// WHY HERE  domain/value-objects: tiny immutable types that make invalid values unrepresentable.
// WHY NOT   raw strings/numbers everywhere: validation repeats and bugs live at boundaries.
// RULES     validate in the factory, no public constructor, equality by value.
// TODO(you) list the VOs for Refund and implement them.

export class RefundId {
  private constructor(readonly value: string) {}

  static of(value: string): RefundId {
    void value;
    throw new Error("TODO(you): implement RefundId.of validation");
  }
}
