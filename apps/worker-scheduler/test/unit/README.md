# unit tests

Unit tests for worker-scheduler: no DB, no broker, no network. Use FakeClock/FakeIdGenerator from @atlas/platform-testing.

**Belongs here**
- pure functions, controllers with fake use-cases, env schema parsing

**Does NOT belong here**
- real I/O (that belongs in test/integration or tests/)
- mocks of the domain

**TODO(you)**
- [ ] one test file per subject: <subject>.test.ts
