import { describe, expect, it } from 'vitest';

import { backoffDelay } from '../src/index.js';

const opts = { baseMs: 100, maxMs: 1000, jitterRatio: 0.2 };

describe('backoffDelay', () => {
  it('grows exponentially and caps at maxMs', () => {
    const mid = () => 0.5;

    expect(backoffDelay(0, opts, mid)).toBe(100);
    expect(backoffDelay(1, opts, mid)).toBe(200);
    expect(backoffDelay(2, opts, mid)).toBe(400);
    expect(backoffDelay(10, opts, mid)).toBe(1000);
  });

  it('applies jitter within +-jitterRatio bounds', () => {
    const low = backoffDelay(1, opts, () => 0);
    const high = backoffDelay(1, opts, () => 1);

    expect(low).toBeGreaterThanOrEqual(160);
    expect(high).toBeLessThanOrEqual(240);
    expect(low).not.toBe(high);
  });

  it('never returns a negative delay', () => {
    expect(
      backoffDelay(0, { baseMs: 10, maxMs: 100, jitterRatio: 2 }, () => 0),
    ).toBeGreaterThanOrEqual(0);
  });
});
