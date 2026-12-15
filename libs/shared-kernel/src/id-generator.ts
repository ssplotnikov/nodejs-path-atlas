// IdGenerator port — the only legal source of fresh aggregate/event/correlation ids.
//
// Rules:
//  - never call randomUUID()/Math.random() directly in domain or application code
//  - ids are opaque strings; callers must not parse them
//  - tests use FakeIdGenerator from @atlas/platform-testing for determinism
//
// WRITE THE REST YOURSELF if you want a different format (step 7):
//  - [ ] default implementation returns a v4 UUID
//  - [ ] test: two calls never collide (batch of 1000)

import { randomUUID } from 'node:crypto';

export interface IdGenerator {
  next(): string;
}

export class SystemIdGenerator implements IdGenerator {
  next(): string {
    return randomUUID();
  }
}
