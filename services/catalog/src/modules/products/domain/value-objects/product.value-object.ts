// services/catalog/src/modules/products/domain/value-objects/product.value-object.ts
// WHAT      ProductId / value objects (immutable, validated on construction).
// WHY HERE  domain/value-objects: tiny immutable types that make invalid values unrepresentable.
// WHY NOT   raw strings/numbers everywhere: validation repeats and bugs live at boundaries.
// RULES     validate in the factory, no public constructor, equality by value.
// TODO(you) list the VOs for Product and implement them.

export class ProductId {
  private constructor(readonly value: string) {}

  static of(value: string): ProductId {
    void value;
    throw new Error("TODO(you): implement ProductId.of validation");
  }
}
