# application/ports

The contracts this module publishes to itself and to others: what it needs, not how it is done.

**Belongs here**
- repository/gateway/clock/id-generator interfaces
- DI token constants or Symbols

**Does NOT belong here**
- implementations
- ORM types leaking into the signature
- one port per method (ports group a cohesive capability)

**TODO(you)**
- [ ] define <thing>.repository.ts with the token (ORDER_REPOSITORY) and the interface
- [ ] keep signatures domain-typed, not database-typed (accept Order, not a row)
- [ ] this folder is a published surface: siblings inject these tokens

**Enforced by:** arch: application/ports/* is importable by other modules; adapters are not.

Part of `subscriptions` module. Read `../README.md` for the public surface before importing across modules.
