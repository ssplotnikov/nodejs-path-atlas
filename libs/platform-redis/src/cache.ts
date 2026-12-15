// libs/platform-redis/src/cache.ts
//
// WHAT      CacheClient port + InMemoryCache reference implementation.
// WHY HERE  caching primitives are used by several modules; the in-memory impl makes tests fast and
//           deterministic without a Redis container.
// WHY NOT   Date.now() inline for TTL: flaky tests and untestable expiry; direct redis client in
//           use-cases: couples business logic to infrastructure.
// RULES     TTL in ms via Clock port; expired == miss (lazy eviction); optional jitter so a whole
//           tenant does not stampede on expiry.

import type { Clock } from '@atlas/shared-kernel';

export interface CacheClient {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T, ttlMs: number): Promise<void>;
  del(key: string): Promise<void>;
}

export class InMemoryCache implements CacheClient {
  constructor(private readonly clock: Clock) {
    void this.clock;
  }

  get<T>(key: string): Promise<T | null> {
    void key;
    return Promise.reject(new Error('TODO(you): implement InMemoryCache.get'));
  }

  set<T>(key: string, value: T, ttlMs: number): Promise<void> {
    void key;
    void value;
    void ttlMs;
    return Promise.reject(new Error('TODO(you): implement InMemoryCache.set'));
  }

  del(key: string): Promise<void> {
    void key;
    return Promise.reject(new Error('TODO(you): implement InMemoryCache.del'));
  }
}
