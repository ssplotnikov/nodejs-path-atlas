# libs/platform-redis

**Introduced at stage:** stage 5
**Purpose:** Cache client, distributed lock with fencing token, rate-limit primitives, idempotency store.

## Rules

- Domain-free. If it needs to know what an Order is, it does not belong here.
- Public surface = `src/index.ts` only. No deep imports from consumers (lint-enforced).
- Every export is a promise to 8 other packages: add reluctantly, delete aggressively.

## TODO(you)

- [ ] cache-aside helper with TTL jitter + singleflight
- [ ] lock with lease + ownership check on write (not just 'acquired')
- [ ] tenant always part of the cache key
