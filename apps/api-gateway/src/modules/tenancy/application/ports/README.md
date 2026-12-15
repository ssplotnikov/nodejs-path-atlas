# application/ports

Interfaces this edge concern depends on (e.g. JWKS fetcher, rate store, routing table).

**Belongs here**
- port interfaces + DI tokens

**Does NOT belong here**
- HTTP client classes
- Redis client calls

**TODO(you)**
- [ ] define only what the edge needs
