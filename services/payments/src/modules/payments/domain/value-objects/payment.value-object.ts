// services/payments/src/modules/payments/domain/value-objects/payment.value-object.ts
// WHAT      PaymentId / value objects (immutable, validated on construction).
// WHY HERE  domain/value-objects: tiny immutable types that make invalid values unrepresentable.
// WHY NOT   raw strings/numbers everywhere: validation repeats and bugs live at boundaries.
// RULES     validate in the factory, no public constructor, equality by value.
// TODO(you) list the VOs for Payment and implement them.

export class PaymentId {
  private constructor(readonly value: string) {}

  static of(value: string): PaymentId {
    void value;
    throw new Error("TODO(you): implement PaymentId.of validation");
  }
}
