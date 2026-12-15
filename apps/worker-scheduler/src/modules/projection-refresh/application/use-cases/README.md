# application/use-cases

Job entry points for projection-refresh.

**Belongs here**
- one public method per job run
- idempotency + lease check

**Does NOT belong here**
- HTTP transport
- retry storm logic

**TODO(you)**
- [ ] safe to re-run; write the failure mode in README
