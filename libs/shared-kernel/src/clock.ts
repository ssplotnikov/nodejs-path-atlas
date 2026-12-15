// libs/shared-kernel/src/clock.ts
//
// WHAT      Clock port + SystemClock default: the only legal source of "now" in domain/application.
// WHY HERE  time is the #1 source of flaky tests and CI timezone bugs; one seam in shared-kernel fixes it.
// WHY NOT   Date.now()/new Date() inline: untestable expiry/scheduling and timezone-dependent tests.
// RULES     returns a fresh Date per call; tests use FakeClock from @atlas/platform-testing.

export interface Clock {
  now(): Date;
}

export class SystemClock implements Clock {
  now(): Date {
    return new Date();
  }
}
