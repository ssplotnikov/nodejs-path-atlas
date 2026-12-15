// Clock port — the only legal source of "now" in domain/application code.
//
// Rules:
//  - never call new Date() / Date.now() outside this file (tests use a fake clock, CI timezones lie)
//  - the port returns a fresh Date instance per call
//
// WRITE THE REST YOURSELF (step 7):
//  - [ ] Clock interface with now(): Date
//  - [ ] SystemClock default implementation (new Date() per call)
//  - [ ] FakeClock in platform-testing (or test helper): fixed time + advance(ms)
//  - [ ] test: two now() calls on SystemClock are non-decreasing

export interface Clock {
  now(): Date;
}

export class SystemClock implements Clock {
  now(): Date {
    return new Date();
  }
}
