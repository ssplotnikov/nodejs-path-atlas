import { describe, expect, it } from 'vitest';

import { InMemoryCache } from '../src/index.js';

function fakeClock(start = '2024-01-01T00:00:00.000Z') {
  let now = new Date(start).getTime();
  return {
    now: () => new Date(now),
    advance: (ms: number) => {
      now += ms;
    },
  };
}

describe('InMemoryCache', () => {
  it('stores and retrieves values until the TTL expires', async () => {
    const c = fakeClock();
    const cache = new InMemoryCache(c);

    await cache.set('k', { a: 1 }, 1000);
    await expect(cache.get('k')).resolves.toEqual({ a: 1 });

    c.advance(1001);
    await expect(cache.get('k')).resolves.toBeNull();
  });

  it('del removes a key and missing keys are null', async () => {
    const cache = new InMemoryCache(fakeClock());
    await cache.set('k', 'v', 1000);
    await cache.del('k');

    await expect(cache.get('k')).resolves.toBeNull();
    await expect(cache.get('nope')).resolves.toBeNull();
  });
});
