// apps/atlas-monolith/src/modules/ordering/domain/value-objects/ordering.value-object.ts
// WHAT      OrderingId / value objects (immutable, validated on construction).
// WHY HERE  domain/value-objects: tiny immutable types that make invalid values unrepresentable.
// WHY NOT   raw strings/numbers everywhere: validation repeats and bugs live at boundaries.
// RULES     validate in the factory, no public constructor, equality by value.
// TODO(you) list the VOs for Ordering and implement them.

export class OrderingId {
  private constructor(readonly value: string) {}

  static of(value: string): OrderingId {
    void value;
    throw new Error("TODO(you): implement OrderingId.of validation");
  }
}
