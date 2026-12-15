# application/ports

Ports for projection-refresh (clock, id, lease store, publisher).

**Belongs here**
- interfaces + DI tokens

**Does NOT belong here**
- infra clients

**TODO(you)**
- [ ] inject Clock/IdGenerator — never Date.now()/UUID inline
