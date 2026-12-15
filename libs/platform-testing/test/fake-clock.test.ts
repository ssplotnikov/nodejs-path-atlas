import { describe, expect, it } from 'vitest';

import { FakeClock } from '../src/index.js';

describe('FakeClock', () => {
  it('starts at a fixed instant and never drifts', () => {
    const clock = new FakeClock('2024-01-01T00:00:00.000Z');

    expect(clock.now().toISOString()).toBe('2024-01-01T00:00:00.000Z');
    expect(clock.now().toISOString()).toBe('2024-01-01T00:00:00.000Z');
  });

  it('advances only when told to', () => {
    const clock = new FakeClock('2024-01-01T00:00:00.000Z');
    clock.advance(90_000);

    expect(clock.now().toISOString()).toBe('2024-01-01T00:01:30.000Z');
  });

  it('returns a copy, so mutating the result cannot move the clock', () => {
    const clock = new FakeClock('2024-01-01T00:00:00.000Z');
    const first = clock.now();
    first.setTime(0);

    expect(clock.now().toISOString()).toBe('2024-01-01T00:00:00.000Z');
  });

  it('set jumps to an explicit instant', () => {
    const clock = new FakeClock();
    clock.set('2030-05-05T12:00:00.000Z');

    expect(clock.now().toISOString()).toBe('2030-05-05T12:00:00.000Z');
  });
});
