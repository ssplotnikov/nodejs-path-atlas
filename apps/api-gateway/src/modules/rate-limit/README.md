# rate-limit (edge)

per-tenant/per-route budgets at the edge (fail open vs closed is an explicit decision). Edge only: no business logic, no DB.

**Belongs here**
- middleware/guards/pipes used by this edge concern
- policy + ports

**Does NOT belong here**
- business rules (services own them)
- direct DB access
- domain entities

**TODO(you)**
- [ ] decide failure mode: dependency down -> fail open or closed, write it in README
