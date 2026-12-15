# domain/events

Facts that already happened. Named in the past tense, versioned, immutable.

**Belongs here**
- OrderPlacedEvent-style classes/interfaces
- the version field
- ids + minimal payload

**Does NOT belong here**
- commands (imperative = a call, not an event)
- full entity dumps
- references to request context

**TODO(you)**
- [ ] define <fact>.event.ts with eventId, occurredAt, version, aggregateId, tenantId
- [ ] payload = what consumers need, not everything you have
- [ ] breaking change = new version + a migration note, never a silent rename

**Enforced by:** wire schemas are mirrored in libs/contracts before implementation.

Part of `subscriptions` module. Read `../README.md` for the public surface before importing across modules.
