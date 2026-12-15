import { describe, expect, it } from 'vitest';

import { FakeIdGenerator } from '../src/index.js';

describe('FakeIdGenerator', () => {
  it('is deterministic: same prefix, same sequence, same ids', () => {
    const first = new FakeIdGenerator('order');
    const second = new FakeIdGenerator('order');

    expect([first.next(), first.next()]).toEqual([second.next(), second.next()]);
  });

  it('creates an order id twice with deterministic values (step 7 prove-it)', () => {
    const ordersA = new FakeIdGenerator('order');
    const ordersB = new FakeIdGenerator('order');

    const idA = ordersA.next();
    const idB = ordersB.next();

    expect(idA).toBe('order-1');
    expect(idB).toBe('order-1');
    expect(idA).toBe(idB);
  });

  it('increments monotonically and never repeats', () => {
    const generator = new FakeIdGenerator();
    const ids = Array.from({ length: 5 }, () => generator.next());

    expect(ids).toEqual(['id-1', 'id-2', 'id-3', 'id-4', 'id-5']);
  });
});
