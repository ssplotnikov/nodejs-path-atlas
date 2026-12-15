import { afterEach, describe, expect, it } from 'vitest';

import { readProcessEnv } from '../src/index.js';

const original = process.env.ATLAS_TEST_PROBE;

afterEach(() => {
  if (original === undefined) {
    delete process.env.ATLAS_TEST_PROBE;
  } else {
    process.env.ATLAS_TEST_PROBE = original;
  }
});

describe('readProcessEnv', () => {
  it('returns a copy of process.env', () => {
    process.env.ATLAS_TEST_PROBE = 'on';

    const env = readProcessEnv();

    expect(env.ATLAS_TEST_PROBE).toBe('on');
    expect(env).not.toBe(process.env);
  });

  it('the returned snapshot does not follow later mutations', () => {
    const env = readProcessEnv();
    process.env.ATLAS_TEST_PROBE = 'changed';

    expect(env.ATLAS_TEST_PROBE).toBeUndefined();
  });
});
