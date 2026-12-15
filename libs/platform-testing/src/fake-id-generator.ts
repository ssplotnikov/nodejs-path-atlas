import type { IdGenerator } from '@atlas/shared-kernel';

/**
 * Deterministic id generator: prefix + monotonic counter, e.g. `order-1`, `order-2`.
 *
 * TODO(you, step 7):
 *  - [ ] next() returns `${prefix}-${n}` with n starting at 1 and incrementing per call
 */
export class FakeIdGenerator implements IdGenerator {
  constructor(prefix = 'id') {
    void prefix;
  }

  next(): string {
    throw new Error('TODO(you, step 7): implement FakeIdGenerator.next');
  }
}
