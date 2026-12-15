// IdGenerator port — the only legal source of fresh aggregate/event/correlation ids.
//
// Rules:
//  - never call randomUUID()/Math.random() directly in domain or application code
//  - ids are opaque strings; callers must not parse them
//  - FakeIdGenerator lives in @atlas/platform-testing for determinism
//
// TODO(you, step 7):
//  - [ ] SystemIdGenerator.next() returns a unique v4 UUID per call

export interface IdGenerator {
  next(): string;
}

export class SystemIdGenerator implements IdGenerator {
  next(): string {
    throw new Error('TODO(you, step 7): implement SystemIdGenerator.next');
  }
}
