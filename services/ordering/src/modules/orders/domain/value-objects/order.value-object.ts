// services/ordering/src/modules/orders/domain/value-objects/order.value-object.ts
// WHAT      OrderId / value objects (immutable, validated on construction).
// WHY HERE  domain/value-objects: tiny immutable types that make invalid values unrepresentable.
// WHY NOT   raw strings/numbers everywhere: validation repeats and bugs live at boundaries.
// RULES     validate in the factory, no public constructor, equality by value.
// TODO(you) list the VOs for Order and implement them.

export class OrderId {
  private constructor(readonly value: string) {}

  static of(value: string): OrderId {
    void value;
    throw new Error("TODO(you): implement OrderId.of validation");
  }
}
