// services/analytics/src/modules/projections/domain/value-objects/projection.value-object.ts
// WHAT      ProjectionId / value objects (immutable, validated on construction).
// WHY HERE  domain/value-objects: tiny immutable types that make invalid values unrepresentable.
// WHY NOT   raw strings/numbers everywhere: validation repeats and bugs live at boundaries.
// RULES     validate in the factory, no public constructor, equality by value.
// TODO(you) list the VOs for Projection and implement them.

export class ProjectionId {
  private constructor(readonly value: string) {}

  static of(value: string): ProjectionId {
    void value;
    throw new Error("TODO(you): implement ProjectionId.of validation");
  }
}
