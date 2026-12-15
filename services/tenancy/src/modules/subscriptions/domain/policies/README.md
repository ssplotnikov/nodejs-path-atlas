# domain/policies

Rules that need more than one entity or a decision that is not a method on an aggregate.

**Belongs here**
- discount/cancellation/refund rules
- pure functions over domain types
- specifications

**Does NOT belong here**
- repository lookups
- configuration secrets (pass typed config in)
- side effects

**TODO(you)**
- [ ] write one policy per decision with a table-driven test
- [ ] name it after the decision: cancellation-window.policy.ts

**Enforced by:** policies are pure: same inputs, same output, no mocks.

Part of `subscriptions` module. Read `../README.md` for the public surface before importing across modules.
