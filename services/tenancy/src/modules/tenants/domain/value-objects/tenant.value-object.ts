// services/tenancy/src/modules/tenants/domain/value-objects/tenant.value-object.ts
// WHAT      TenantId / value objects (immutable, validated on construction).
// WHY HERE  domain/value-objects: tiny immutable types that make invalid values unrepresentable.
// WHY NOT   raw strings/numbers everywhere: validation repeats and bugs live at boundaries.
// RULES     validate in the factory, no public constructor, equality by value.
// TODO(you) list the VOs for Tenant and implement them.

export class TenantId {
  private constructor(readonly value: string) {}

  static of(value: string): TenantId {
    void value;
    throw new Error("TODO(you): implement TenantId.of validation");
  }
}
