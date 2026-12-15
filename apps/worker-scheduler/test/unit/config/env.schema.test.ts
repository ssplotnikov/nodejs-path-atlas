import { describe, expect, it } from 'vitest';

import { InvalidEnvError, parseEnv } from '../../../src/config/env.schema.js';

describe('worker-scheduler parseEnv', () => {
  it('applies safe defaults when nothing is set', () => {
    expect(parseEnv({})).toEqual({ NODE_ENV: 'development', PORT: 3000, LOG_LEVEL: 'info' });
  });

  it('parses valid explicit values', () => {
    expect(parseEnv({ NODE_ENV: 'production', PORT: '8080', LOG_LEVEL: 'warn' })).toEqual({
      NODE_ENV: 'production',
      PORT: 8080,
      LOG_LEVEL: 'warn',
    });
  });

  it('ignores unrelated OS env vars', () => {
    expect(parseEnv({ HOME: '/root', PATH: '/usr/bin', PORT: '4000' }).PORT).toBe(4000);
  });

  it.each([
    ['PORT', 'abc'],
    ['PORT', '0'],
    ['PORT', '70000'],
    ['PORT', '3000.5'],
  ])('rejects invalid %s=%s with one clear line', (key, value) => {
    expect(() => parseEnv({ [key]: value })).toThrow(InvalidEnvError);

    try {
      parseEnv({ [key]: value });
    } catch (error) {
      expect((error as Error).message).toMatch(new RegExp(`^invalid config: ${key}=`));
      expect((error as Error).message).not.toContain('\n');
    }
  });

  it('rejects unknown NODE_ENV and LOG_LEVEL', () => {
    expect(() => parseEnv({ NODE_ENV: 'staging' })).toThrow(InvalidEnvError);
    expect(() => parseEnv({ LOG_LEVEL: 'verbose' })).toThrow(InvalidEnvError);
  });
});
