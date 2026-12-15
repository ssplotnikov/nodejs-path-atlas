# api

Transport in: HTTP/queue entry points and everything that only exists because of them.

**Belongs here**
- controllers
- dto
- presenters
- guards/pipes/filters used only by this module

**Does NOT belong here**
- business rules (they live in domain/)
- transactions (use-case boundary, docs/04 §3)
- repository or ORM access — controllers never touch storage

**TODO(you)**
- [ ] one controller per aggregate; each handler: DTO -> command -> ONE use-case -> presenter
- [ ] map DomainError -> problem+json in the shared exception filter, not here
- [ ] keep the file readable in one screen; if not, the use-case is doing too little

**Enforced by:** ESLint: api/ may not import ORM (docs/04 §3).

Part of `subscriptions` module. Read `../README.md` for the public surface before importing across modules.
