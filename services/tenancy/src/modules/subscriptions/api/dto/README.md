# api/dto

The wire contract: what a client sends and receives. Nothing more.

**Belongs here**
- request/response shapes
- validation decorators
- OpenAPI annotations

**Does NOT belong here**
- domain entities
- use-case commands (a DTO is not a command — map explicitly)
- computed business values

**TODO(you)**
- [ ] create-<name>.request.ts + <name>.response.ts per endpoint
- [ ] validation rules that need the DB are NOT DTO rules (docs/04 §1) — move them into the use-case
- [ ] this folder is a published surface: siblings may import these types

**Enforced by:** arch: api/dto/* is importable by other modules; everything else in api/ is not.

Part of `subscriptions` module. Read `../README.md` for the public surface before importing across modules.
