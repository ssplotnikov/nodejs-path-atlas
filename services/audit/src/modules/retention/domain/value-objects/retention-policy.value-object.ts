// services/audit/src/modules/retention/domain/value-objects/retention-policy.value-object.ts
// WHAT      RetentionPolicyId / value objects (immutable, validated on construction).
// WHY HERE  domain/value-objects: tiny immutable types that make invalid values unrepresentable.
// WHY NOT   raw strings/numbers everywhere: validation repeats and bugs live at boundaries.
// RULES     validate in the factory, no public constructor, equality by value.
// TODO(you) list the VOs for RetentionPolicy and implement them.

export class RetentionPolicyId {
  private constructor(readonly value: string) {}

  static of(value: string): RetentionPolicyId {
    void value;
    throw new Error("TODO(you): implement RetentionPolicyId.of validation");
  }
}
