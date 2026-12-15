// libs/platform-resilience/src/backoff.ts
//
// WHAT      backoffDelay(): exponential backoff with jitter.
// WHY HERE  shared by HTTP retries and broker redelivery: one policy, one place to reason about load.
// WHY NOT   fixed delay: synchronised retries from many instances hit a recovering dependency at once;
//           Math.random() inline: non-deterministic tests.
// RULES     delay = min(maxMs, baseMs * 2^attempt) with jitter +-jitterRatio, never negative,
//           rng injectable for tests.

export interface BackoffOptions {
  readonly baseMs: number;
  readonly maxMs: number;
  readonly jitterRatio: number;
}

export function backoffDelay(
  attempt: number,
  options: BackoffOptions,
  rng: () => number = Math.random,
): number {
  void attempt;
  void options;
  void rng;
  throw new Error('TODO(you): implement backoffDelay');
}
