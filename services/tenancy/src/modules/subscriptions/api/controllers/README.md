# api/controllers

The only place a request becomes a command.

**Belongs here**
- @Controller classes, route decorators, one call per handler

**Does NOT belong here**
- validation logic beyond the DTO
- authZ decisions on business data (guards do the coarse check)
- loops over repositories

**TODO(you)**
- [ ] write <aggregate>.controller.ts with one method per endpoint
- [ ] return a presenter-built response, never an entity
- [ ] decide the status codes once (201 on create, 202 on accepted async work) and hold them

**Enforced by:** arch: controllers are never imported by domain/ or application/.

Part of `subscriptions` module. Read `../README.md` for the public surface before importing across modules.
