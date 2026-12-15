# application/event-handlers

Reactions to facts published by other modules or by this one.

**Belongs here**
- @EventHandler-style classes
- idempotent apply-once logic
- translation of an event into a use-case call

**Does NOT belong here**
- the state ownership of the emitter's aggregate
- synchronous request/response behaviour
- long loops that hold a transaction

**TODO(you)**
- [ ] assume every event arrives twice and out of order — dedupe on (eventId) and check versions
- [ ] record what you consumed, so a replay does not double-charge anyone
- [ ] on failure: retry with backoff, then DLQ — never swallow

**Enforced by:** handlers may only call ports of THIS module; cross-module data comes from the event payload.

Part of `subscriptions` module. Read `../README.md` for the public surface before importing across modules.
