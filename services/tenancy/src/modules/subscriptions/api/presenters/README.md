# api/presenters

Domain result -> response shape. The translation layer that keeps entities private.

**Belongs here**
- pure functions/classes with no I/O
- field selection and formatting (dates, money serialization)

**Does NOT belong here**
- entity mutation
- localization with DB lookups
- anything that can throw a transport error

**TODO(you)**
- [ ] one presenter per response DTO
- [ ] decide how money is serialized (minor units + currency) and never deviate

**Enforced by:** domain and application never import presenters.

Part of `subscriptions` module. Read `../README.md` for the public surface before importing across modules.
