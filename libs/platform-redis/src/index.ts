// libs/platform-redis/src/index.ts
//
// WHAT      Public surface: cache/lock/rate-limit primitives.
// WHY HERE  caching and locking must be testable and consistent.
// WHY NOT   raw redis client calls in business code.
// RULES     export interfaces/classes only; no imports from apps/ or services/; domain-free.

export { InMemoryCache, type CacheClient } from './cache.js';
