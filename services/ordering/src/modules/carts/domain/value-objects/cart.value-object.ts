// services/ordering/src/modules/carts/domain/value-objects/cart.value-object.ts
// WHAT      CartId / value objects (immutable, validated on construction).
// WHY HERE  domain/value-objects: tiny immutable types that make invalid values unrepresentable.
// WHY NOT   raw strings/numbers everywhere: validation repeats and bugs live at boundaries.
// RULES     validate in the factory, no public constructor, equality by value.
// TODO(you) list the VOs for Cart and implement them.

export class CartId {
  private constructor(readonly value: string) {}

  static of(value: string): CartId {
    void value;
    throw new Error("TODO(you): implement CartId.of validation");
  }
}
