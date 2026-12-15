# infrastructure/persistence

The database, contained.

**Belongs here**
- Postgres<X>Repository
- <X>OrmEntity + mapper
- query builders
- outbox table writer

**Does NOT belong here**
- transactions opened by repository methods (the use-case owns the boundary)
- domain rules re-implemented in SQL
- cross-module tables

**TODO(you)**
- [ ] save/find by aggregate id; return domain objects, never rows
- [ ] one mapper file per aggregate: row <-> domain, both directions tested
- [ ] write the migration in migrations/ — forward-only, reviewed

**Enforced by:** a repository is never exported from the module; others use the port.

Part of `subscriptions` module. Read `../README.md` for the public surface before importing across modules.
