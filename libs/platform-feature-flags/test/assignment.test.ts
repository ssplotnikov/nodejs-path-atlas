import { describe, expect, it } from 'vitest';

import { assignVariant } from '../src/index.js';

describe('assignVariant', () => {
  it('is deterministic: same subject and experiment -> same variant', () => {
    const input = {
      experimentKey: 'checkout-v2',
      subjectId: 'buyer-42',
      variants: ['control', 'treatment'],
      percentage: 50,
    };
    expect(assignVariant(input)).toBe(assignVariant(input));
  });

  it('spreads subjects roughly evenly at 50%', () => {
    const counts: Record<string, number> = { control: 0, treatment: 0 };
    for (let i = 0; i < 1000; i++) {
      const v = assignVariant({
        experimentKey: 'exp',
        subjectId: 'buyer-' + String(i),
        variants: ['control', 'treatment'],
        percentage: 50,
      });
      counts[v] = (counts[v] ?? 0) + 1;
    }
    expect(counts.control).toBeGreaterThan(450);
    expect(counts.treatment).toBeGreaterThan(450);
  });

  it('100% always returns the last variant, 0% the first (control)', () => {
    const base = { experimentKey: 'exp', subjectId: 'u1', variants: ['control', 'treatment'] };
    expect(assignVariant({ ...base, percentage: 100 })).toBe('treatment');
    expect(assignVariant({ ...base, percentage: 0 })).toBe('control');
  });
});
