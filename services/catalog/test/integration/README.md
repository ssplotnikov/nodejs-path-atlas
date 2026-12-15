# integration tests

Tests that need real infrastructure (Postgres/Redis/broker via Testcontainers). Slower, fewer, high-signal.

**Belongs here**
- repository adapters + mappers against real Postgres
- outbox/consumer round trips
- transaction rollback behaviour

**Does NOT belong here**
- mocks of the DB (that is a unit test in disguise)
- tests that share mutable state across files

**TODO(you)**
- [ ] one test file per subject, named <subject>.test.ts
- [ ] every bug fix starts with a failing test here
