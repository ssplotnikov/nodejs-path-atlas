// services/identity/src/modules/members/domain/value-objects/member.value-object.ts
// WHAT      MemberId / value objects (immutable, validated on construction).
// WHY HERE  domain/value-objects: tiny immutable types that make invalid values unrepresentable.
// WHY NOT   raw strings/numbers everywhere: validation repeats and bugs live at boundaries.
// RULES     validate in the factory, no public constructor, equality by value.
// TODO(you) list the VOs for Member and implement them.

export class MemberId {
  private constructor(readonly value: string) {}

  static of(value: string): MemberId {
    void value;
    throw new Error("TODO(you): implement MemberId.of validation");
  }
}
