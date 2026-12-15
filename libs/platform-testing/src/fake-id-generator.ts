import type { IdGenerator } from '@atlas/shared-kernel';

/** Deterministic id generator: prefix + monotonic counter, e.g. `order-1`, `order-2`. */
export class FakeIdGenerator implements IdGenerator {
  private counter = 0;

  constructor(private readonly prefix = 'id') {}

  next(): string {
    this.counter += 1;
    return `${this.prefix}-${String(this.counter)}`;
  }
}
