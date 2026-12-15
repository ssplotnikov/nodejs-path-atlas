import { describe, expect, it } from 'vitest';

import { redact } from '../src/index.js';

describe('redact', () => {
  it('redacts sensitive keys, case-insensitively, at any depth', () => {
    const input = {
      email: 'buyer@example.com',
      Authorization: 'Bearer secret',
      nested: { cookie: 'sid=abc', token: 't0ken', safe: 'ok' },
      list: [{ password: 'p' }],
      orderId: 'o-1',
    };

    const out = redact(input);

    expect(out).toEqual({
      email: '[REDACTED]',
      Authorization: '[REDACTED]',
      nested: { cookie: '[REDACTED]', token: '[REDACTED]', safe: 'ok' },
      list: [{ password: '[REDACTED]' }],
      orderId: 'o-1',
    });
    expect(input.email).toBe('buyer@example.com');
  });
});
