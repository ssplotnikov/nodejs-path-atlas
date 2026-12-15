import { describe, expect, it } from 'vitest';

import { SystemIdGenerator } from '../src/index.js';

const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

describe('SystemIdGenerator', () => {
  it('returns a v4 UUID string', () => {
    expect(new SystemIdGenerator().next()).toMatch(UUID_V4);
  });

  it('never collides across 1000 calls', () => {
    const generator = new SystemIdGenerator();
    const ids = new Set(Array.from({ length: 1000 }, () => generator.next()));

    expect(ids.size).toBe(1000);
  });
});
