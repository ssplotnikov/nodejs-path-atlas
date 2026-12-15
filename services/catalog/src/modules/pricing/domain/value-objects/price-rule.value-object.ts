// services/catalog/src/modules/pricing/domain/value-objects/price-rule.value-object.ts
// WHAT      PriceRuleId / value objects (immutable, validated on construction).
// WHY HERE  domain/value-objects: tiny immutable types that make invalid values unrepresentable.
// WHY NOT   raw strings/numbers everywhere: validation repeats and bugs live at boundaries.
// RULES     validate in the factory, no public constructor, equality by value.
// TODO(you) list the VOs for PriceRule and implement them.

export class PriceRuleId {
  private constructor(readonly value: string) {}

  static of(value: string): PriceRuleId {
    void value;
    throw new Error("TODO(you): implement PriceRuleId.of validation");
  }
}
