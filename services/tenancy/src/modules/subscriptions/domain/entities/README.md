# domain/entities

Aggregates: the consistency boundary of one transaction.

**Belongs here**
- <name>.ts with a private constructor and a factory
- state transitions
- invariant checks

**Does NOT belong here**
- ORM decorators
- public setters that skip invariants
- cross-aggregate navigation (reference by id)

**TODO(you)**
- [ ] write the state machine table first (which status may go to which)
- [ ] one aggregate per transaction; multi-aggregate means events, not a bigger transaction
- [ ] carry the optimistic-concurrency version on the aggregate

**Enforced by:** one file per aggregate; entities never leave the application layer.

Part of `subscriptions` module. Read `../README.md` for the public surface before importing across modules.
