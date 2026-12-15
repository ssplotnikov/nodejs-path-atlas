import type { Clock } from '@atlas/shared-kernel';

/** Deterministic clock: starts at a fixed instant, moves only when the test says so. */
export class FakeClock implements Clock {
  private current: Date;

  constructor(start: Date | string = '2024-01-01T00:00:00.000Z') {
    this.current = new Date(start);
  }

  now(): Date {
    // Fresh Date per call: a caller mutating the result cannot move the clock.
    return new Date(this.current);
  }

  advance(ms: number): void {
    this.current = new Date(this.current.getTime() + ms);
  }

  set(date: Date | string): void {
    this.current = new Date(date);
  }
}
