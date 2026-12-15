# domain

The business rules, expressed as types. The only layer that would survive a framework switch.

**Belongs here**
- entities/aggregates with invariants
- value objects
- domain events
- policies
- domain errors

**Does NOT belong here**
- npm imports at all — no Nest, no ORM, no zod, no HTTP
- I/O of any kind
- transaction management

**TODO(you)**
- [ ] make invalid states unrepresentable (private constructors + factories)
- [ ] prove it: unit tests with zero mocks, milliseconds each
- [ ] if a rule needs a database to decide, it is not a domain rule

**Enforced by:** ESLint + arch: domain/ may not import node_modules (docs/04 §3).

Part of `subscriptions` module. Read `../README.md` for the public surface before importing across modules.
