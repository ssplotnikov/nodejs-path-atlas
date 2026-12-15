# shared

Service-local helpers used by more than one module inside THIS service only.

**Belongs here**
- local mappers, local tokens, service-specific utilities

**Does NOT belong here**
- anything another service or lib could reuse — put it in libs/platform-* or libs/shared-kernel
- business concepts shared between modules (use ports/events instead)

**TODO(you)**
- [ ] keep it empty as long as possible; if it grows domain types, it is a missing module
