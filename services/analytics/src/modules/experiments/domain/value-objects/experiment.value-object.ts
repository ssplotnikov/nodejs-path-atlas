// services/analytics/src/modules/experiments/domain/value-objects/experiment.value-object.ts
// WHAT      ExperimentId / value objects (immutable, validated on construction).
// WHY HERE  domain/value-objects: tiny immutable types that make invalid values unrepresentable.
// WHY NOT   raw strings/numbers everywhere: validation repeats and bugs live at boundaries.
// RULES     validate in the factory, no public constructor, equality by value.
// TODO(you) list the VOs for Experiment and implement them.

export class ExperimentId {
  private constructor(readonly value: string) {}

  static of(value: string): ExperimentId {
    void value;
    throw new Error("TODO(you): implement ExperimentId.of validation");
  }
}
