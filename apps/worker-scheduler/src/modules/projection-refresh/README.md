# projection-refresh (worker)

rebuilds read projections from events idempotently. Background only: never runs in the API process.

**Belongs here**
- job handler/use-case, lease/leader logic
- idempotent processing

**Does NOT belong here**
- HTTP controllers
- business rules (services own them)

**TODO(you)**
- [ ] single-leader or lease-based execution; job must be safe to run twice
