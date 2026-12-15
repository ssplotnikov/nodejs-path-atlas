// apps/worker-scheduler/src/config/env.schema.ts
//
// WHAT      Env schema for worker-scheduler: raw env record -> typed, validated config object.
// WHY HERE  config/ is the only schema of this process; process.env is read once in @atlas/platform-config.
// WHY NOT   process.env scattered in code: untestable, no validation, one bad value fails at 3am
//           instead of at boot; defaults for secrets: a missing secret becomes a silent security hole.
// RULES     fail fast at boot with ONE line; unknown OS vars ignored; secrets have no defaults.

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
  throw new Error('TODO(you): implement parseEnv');
}
