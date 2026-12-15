// Clock port — the only legal source of "now" in domain/application code.
//
// Rules:
//  - never call new Date() / Date.now() outside this file (tests use a fake clock, CI timezones lie)
//  - the port returns a fresh Date instance per call
//  - FakeClock lives in @atlas/platform-testing: fixed time + advance(ms) + set(date)
//
// TODO(you, step 7):
//  - [ ] SystemClock.now() returns a fresh Date for the current instant

export interface Clock {
  now(): Date;
}

export class SystemClock implements Clock {
  now(): Date {
    throw new Error('TODO(you, step 7): implement SystemClock.now');
  }
}
