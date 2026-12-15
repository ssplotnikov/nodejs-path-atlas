import { describe, expect, it } from 'vitest';

import { SystemClock } from '../src/index.js';

// No fake timers here: the contract we test is monotonic non-decreasing time and fresh objects,
// not a specific instant (which would break under clock skew or fake timers).
describe('SystemClock', () => {
  it('returns a fresh Date instance per call', () => {
    const clock = new SystemClock();
    const first = clock.now();
    const second = clock.now();

    expect(first).toBeInstanceOf(Date);
    expect(second).toBeInstanceOf(Date);
    expect(second).not.toBe(first);
    expect(Number.isNaN(first.getTime())).toBe(false);
  });

  it('is non-decreasing', () => {
    const clock = new SystemClock();
    const before = clock.now().getTime();
    const after = clock.now().getTime();

    expect(after).toBeGreaterThanOrEqual(before);
  });

  it('mutating a returned Date does not affect the next call', () => {
    const clock = new SystemClock();
    const first = clock.now();
    first.setTime(0);

    expect(clock.now().getTime()).toBeGreaterThan(0);
  });
});
