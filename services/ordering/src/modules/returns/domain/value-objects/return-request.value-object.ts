// services/ordering/src/modules/returns/domain/value-objects/return-request.value-object.ts
// WHAT      ReturnRequestId / value objects (immutable, validated on construction).
// WHY HERE  domain/value-objects: tiny immutable types that make invalid values unrepresentable.
// WHY NOT   raw strings/numbers everywhere: validation repeats and bugs live at boundaries.
// RULES     validate in the factory, no public constructor, equality by value.
// TODO(you) list the VOs for ReturnRequest and implement them.

export class ReturnRequestId {
  private constructor(readonly value: string) {}

  static of(value: string): ReturnRequestId {
    void value;
    throw new Error("TODO(you): implement ReturnRequestId.of validation");
  }
}
