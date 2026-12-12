# deliveries (notifications)

Vertical slice. Everything about this capability lives here; nothing about it lives in another module.

| Folder | Put here | Never put here |
|--------|----------|----------------|
| `api/` | controllers, request/response DTOs, mappers, presenters | business rules, transactions |
| `application/` | use-cases, ports (interfaces), event handlers, saga steps | ORM, HTTP objects, raw SQL |
| `domain/` | entities, value objects, domain events, policies, domain errors | any npm import, Nest, ORM |
| `infrastructure/` | ORM adapters, mappers, external clients (ACL), outbox writer | decisions |

Invariants of this capability go here as a list, each with the test that proves it:

```
I1: <invariant>                     -> test: <file>::<test name>
I2: <state machine transition>      -> test: ...
I3: <concurrency/idempotency rule>  -> test: ...
```
