// Env schema for atlas-monolith — skeleton for step 8 (YOU WRITE).
//
// TODO(you, step 8):
//  - [ ] zod schema: NODE_ENV (development|test|production, default development),
//        PORT (integer 1..65535, default 3000), LOG_LEVEL (fatal|error|warn|info|debug|trace, default info)
//  - [ ] add every var the app actually reads (docs/16-environment-variables.md), no more
//  - [ ] secrets never have defaults: missing -> invalid, not "changeme"
//  - [ ] unknown OS env vars are ignored (process.env is shared with the shell)
//  - [ ] invalid value -> InvalidEnvError with ONE line: "invalid config: PORT=abc (expected integer 1..65535)"

import type { RawEnv } from '@atlas/platform-config';

export type NodeEnv = 'development' | 'test' | 'production';
export type LogLevel = 'fatal' | 'error' | 'warn' | 'info' | 'debug' | 'trace';

export interface Env {
  readonly NODE_ENV: NodeEnv;
  readonly PORT: number;
  readonly LOG_LEVEL: LogLevel;
}

export class InvalidEnvError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidEnvError';
  }
}

export function parseEnv(raw: RawEnv): Env {
  void raw;
  throw new Error('TODO(you, step 8): implement parseEnv');
}
