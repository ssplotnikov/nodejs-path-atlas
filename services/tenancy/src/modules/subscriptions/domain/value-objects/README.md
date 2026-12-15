# domain/value-objects

Small immutable types that make wrong values unconstructable.

**Belongs here**
- Money, Currency, Sku, Quantity, TenantId
- validation in the constructor
- equality + formatting

**Does NOT belong here**
- primitives wrapped for no reason
- anything mutable
- serialization concerns

**TODO(you)**
- [ ] money = integer minor units + currency; no floats anywhere (docs/02)
- [ ] reject empty/blank/negative at construction, not later in a use-case
- [ ] if a type is used by every module, it belongs in libs/shared-kernel instead

**Enforced by:** shared-kernel stays under ~10 types; the rest belongs to its module.

Part of `subscriptions` module. Read `../README.md` for the public surface before importing across modules.
