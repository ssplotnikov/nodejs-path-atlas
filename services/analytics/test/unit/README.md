# unit tests

Domain and use-case tests with zero I/O: no DB, no broker, no HTTP. Use FakeClock/FakeIdGenerator from @atlas/platform-testing.

**Belongs here**
- domain invariants, state machine, money math
- use-cases with fake ports

**Does NOT belong here**
- anything that opens a socket or a DB connection
- mocks of domain objects

**TODO(you)**
- [ ] one test file per subject, named <subject>.test.ts
- [ ] every bug fix starts with a failing test here
