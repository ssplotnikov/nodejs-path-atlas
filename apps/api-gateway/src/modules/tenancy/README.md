# tenancy (edge)

resolves tenant from the verified token/host and sets the request context. Edge only: no business logic, no DB.

**Belongs here**
- middleware/guards/pipes used by this edge concern
- policy + ports

**Does NOT belong here**
- business rules (services own them)
- direct DB access
- domain entities

**TODO(you)**
- [ ] decide failure mode: dependency down -> fail open or closed, write it in README
