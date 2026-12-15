// Env schema for atlas-monolith — skeleton for step 8.
//
// WRITE THE REST YOURSELF:
//  - [ ] add every var the app actually reads (docs/16-environment-variables.md), no more
//  - [ ] secrets never have defaults: missing -> invalid, not "changeme"
//  - [ ] ranges: PORT 1..65535, timeouts > 0
//  - [ ] keep the error message ONE line: "invalid config: PORT=abc (expected integer 1..65535)"

import { z } from 'zod';

import type { RawEnv } from '@atlas/platform-config';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
});

export type Env = z.infer<typeof envSchema>;

export class InvalidEnvError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidEnvError';
  }
}

/**
 * Validates the raw env into a typed object.
 * Unknown keys are ignored on purpose: process.env is shared with the OS/shell. Typos in a
 * .env file are caught by the typed Env object, not by rejecting the whole environment.
 */
export function parseEnv(raw: RawEnv): Env {
  const result = envSchema.safeParse(raw);
  if (!result.success) {
    const first = result.error.issues[0];
    const path = first?.path.join('.') ?? 'env';
    const received = raw[path] ?? '';
    const expected = first?.message ?? 'invalid value';
    throw new InvalidEnvError(`invalid config: ${path}=${received} (${expected})`);
  }
  return result.data;
}
