# infrastructure/clients

Outbound calls to other modules or third parties, behind an anti-corruption layer.

**Belongs here**
- HTTP/broker clients
- response -> domain type mapping
- timeout/retry/circuit-breaker wiring via platform-http

**Does NOT belong here**
- retry storms (bounded retries + jitter only)
- credentials in code
- domain rules about the remote system

**TODO(you)**
- [ ] every outbound call: explicit timeout, bounded retry, trace propagation (apps README rule)
- [ ] map remote errors to your own DomainError/InfrastructureError
- [ ] decide what happens when it is down: fail fast, cache, or queue — write it in the module README

**Enforced by:** clients depend on ports, never the other way round.

Part of `subscriptions` module. Read `../README.md` for the public surface before importing across modules.
