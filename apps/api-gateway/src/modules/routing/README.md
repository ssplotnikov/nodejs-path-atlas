# routing (edge)

forwards /v1/* to the owning service with timeout, retry budget and trace propagation. Edge only: no business logic, no DB.

**Belongs here**
- middleware/guards/pipes used by this edge concern
- policy + ports

**Does NOT belong here**
- business rules (services own them)
- direct DB access
- domain entities

**TODO(you)**
- [ ] decide failure mode: dependency down -> fail open or closed, write it in README
