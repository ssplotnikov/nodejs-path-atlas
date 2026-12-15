// services/identity/src/modules/sessions/domain/value-objects/session.value-object.ts
// WHAT      SessionId / value objects (immutable, validated on construction).
// WHY HERE  domain/value-objects: tiny immutable types that make invalid values unrepresentable.
// WHY NOT   raw strings/numbers everywhere: validation repeats and bugs live at boundaries.
// RULES     validate in the factory, no public constructor, equality by value.
// TODO(you) list the VOs for Session and implement them.

export class SessionId {
  private constructor(readonly value: string) {}

  static of(value: string): SessionId {
    void value;
    throw new Error("TODO(you): implement SessionId.of validation");
  }
}
