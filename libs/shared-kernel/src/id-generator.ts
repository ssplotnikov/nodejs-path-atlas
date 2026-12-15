// libs/shared-kernel/src/id-generator.ts
//
// WHAT      IdGenerator port + SystemIdGenerator (v4 UUID): the only legal source of new ids.
// WHY HERE  ids appear in domain events, aggregates and envelopes; tests need deterministic ids.
// WHY NOT   randomUUID() inline: tests assert on ids become flaky and id policy cannot change once.
// RULES     ids are opaque strings; callers never parse them; tests use FakeIdGenerator.

import { randomUUID } from 'node:crypto';

export interface IdGenerator {
  next(): string;
}

export class SystemIdGenerator implements IdGenerator {
  next(): string {
    return randomUUID();
  }
}
