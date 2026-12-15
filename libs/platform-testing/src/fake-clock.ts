import type { Clock } from "@atlas/shared-kernel";

/**
 * Deterministic clock: starts at a fixed instant, moves only when the test says so.
 *
 * TODO(you, step 7):
 *  - [ ] now() returns a fresh Date copy of the current instant (mutating result cannot move clock)
 *  - [ ] advance(ms) moves the clock forward
 *  - [ ] set(date) jumps to an explicit instant
 */
export class FakeClock implements Clock {
  constructor(private start: Date | string = "2024-01-01T00:00:00.000Z") {
    this.start = start;
  }

  now(): Date {
    return new Date(this.start);
  }

  advance(ms: number): void {
    const currentMs = new Date(this.start).getTime();

    this.start = new Date(ms + currentMs);
  }

  set(date: Date | string): void {
    this.start = new Date(date);
  }
}
