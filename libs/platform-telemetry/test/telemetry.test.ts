import { describe, expect, it } from 'vitest';

import { spanName } from '../src/index.js';

describe('spanName', () => {
  it('builds "<service>.<operation>" names', () => {
    expect(spanName('ordering', 'place-order')).toBe('ordering.place-order');
  });
});
