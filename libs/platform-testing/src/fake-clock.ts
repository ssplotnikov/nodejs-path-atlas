import type { Clock } from '@atlas/shared-kernel';

/**
 * Deterministic clock: starts at a fixed instant, moves only when the test says so.
 *
 * TODO(you, step 7):
 *  - [ ] now() returns a fresh Date copy of the current instant (mutating result cannot move clock)
 *  - [ ] advance(ms) moves the clock forward
 *  - [ ] set(date) jumps to an explicit instant
 */
export class FakeClock implements Clock {
  constructor(start: Date | string = '2024-01-01T00:00:00.000Z') {
    void start;
  }

  now(): Date {
    throw new Error('TODO(you, step 7): implement FakeClock.now');
  }

  advance(ms: number): void {
    void ms;
    throw new Error('TODO(you, step 7): implement FakeClock.advance');
  }

  set(date: Date | string): void {
    void date;
    throw new Error('TODO(you, step 7): implement FakeClock.set');
  }
}
