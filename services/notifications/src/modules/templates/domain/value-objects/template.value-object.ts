// services/notifications/src/modules/templates/domain/value-objects/template.value-object.ts
// WHAT      TemplateId / value objects (immutable, validated on construction).
// WHY HERE  domain/value-objects: tiny immutable types that make invalid values unrepresentable.
// WHY NOT   raw strings/numbers everywhere: validation repeats and bugs live at boundaries.
// RULES     validate in the factory, no public constructor, equality by value.
// TODO(you) list the VOs for Template and implement them.

export class TemplateId {
  private constructor(readonly value: string) {}

  static of(value: string): TemplateId {
    void value;
    throw new Error("TODO(you): implement TemplateId.of validation");
  }
}
