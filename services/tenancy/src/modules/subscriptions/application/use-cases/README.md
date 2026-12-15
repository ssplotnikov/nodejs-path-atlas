# application/use-cases

One class = one operation a human or a system asked for.

**Belongs here**
- execute(command) as the single public method
- the transaction boundary
- policy checks, idempotency, orchestration

**Does NOT belong here**
- HTTP concepts (HttpException, status codes)
- queries for other modules' data — call their port
- loops that belong in a domain policy

**TODO(you)**
- [ ] name it <verb><noun>.use-case.ts (place-order.use-case.ts)
- [ ] input = validated + authorized command; output = result type, never an entity
- [ ] decide the failure modes explicitly and test them with fake ports

**Enforced by:** unit tests here use fake ports — zero containers.

Part of `subscriptions` module. Read `../README.md` for the public surface before importing across modules.
