# infrastructure

Adapters: the only place this module knows about a technology.

**Belongs here**
- repository implementations
- ORM entities + mappers
- outbound clients (ACL)
- outbox writer, publishers, consumers

**Does NOT belong here**
- business decisions (an if about the business belongs in domain/)
- use-cases
- validation of business rules

**TODO(you)**
- [ ] implement each port here and bind it in <module>.module.ts
- [ ] always enforce the tenant filter in the adapter — ambient context, not a parameter
- [ ] integration-test it against a real DB/broker (Testcontainers), not a mock

**Enforced by:** arch: infrastructure/ may import application/ + domain/; never api/.

Part of `subscriptions` module. Read `../README.md` for the public surface before importing across modules.
