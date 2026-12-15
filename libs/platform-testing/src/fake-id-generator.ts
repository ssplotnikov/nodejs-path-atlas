// libs/platform-testing/src/fake-id-generator.ts
//
// WHAT      FakeIdGenerator: deterministic prefix+counter ids for tests.
// WHY HERE  test kit; keeps assertions readable instead of random UUIDs.
// WHY NOT   mocking the module: module mocks leak between tests; a port implementation is scoped.

import type { IdGenerator } from '@atlas/shared-kernel';

/**
 * Deterministic id generator: prefix + monotonic counter, e.g. `order-1`, `order-2`.
 */
export class FakeIdGenerator implements IdGenerator {
  private readonly prefix: string;
  private counter = 0;

  constructor(prefix = 'id') {
    this.prefix = prefix;
  }

  next(): string {
    this.counter++;
    return `${this.prefix}-${this.counter}`;
  }
}
