# application

Orchestration: the steps of one business operation, in order, with one transaction boundary.

**Belongs here**
- use-cases
- ports (the interfaces this module owns)
- event handlers
- saga/process steps

**Does NOT belong here**
- ORM or SQL
- HTTP transport packages (@nestjs/platform-*), Request/Response objects
- @nestjs/config — inject a typed config provider instead

**TODO(you)**
- [ ] every port this module needs gets an interface + a DI token here
- [ ] idempotency lives here, not in the controller (docs/04 §3)
- [ ] no broker/HTTP call inside a DB transaction: write to the outbox

**Enforced by:** ESLint: application/ may import @nestjs/common for DI only; no ORM, no HTTP packages.

Part of `subscriptions` module. Read `../README.md` for the public surface before importing across modules.
