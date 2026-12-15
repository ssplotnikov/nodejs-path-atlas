# domain/errors

Failure types that mean something in the business language.

**Belongs here**
- DomainError subclasses
- stable machine-readable codes
- messages safe to show a user

**Does NOT belong here**
- HTTP status codes
- stack-trace plumbing
- catch-all Error throws for expected branches

**TODO(you)**
- [ ] one error type per failure reason, with a code (docs/04 §5)
- [ ] map code -> problem+json in the edge filter, once
- [ ] never leak internal codes or SQL text to the client

**Enforced by:** domain errors never import Nest; infrastructure translates only when it must.

Part of `subscriptions` module. Read `../README.md` for the public surface before importing across modules.
