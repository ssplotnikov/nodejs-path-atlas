// Cache client port + an in-memory reference implementation for tests.
//
// TODO(you):
//  - [ ] get/set/del with TTL in milliseconds (clock comes from Clock port — never Date.now())
//  - [ ] expired entry behaves like a miss and is evicted lazily
//  - [ ] optional TTL jitter ratio so a whole tenant's keys do not expire at once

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
