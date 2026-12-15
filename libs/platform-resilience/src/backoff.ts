// Exponential backoff with jitter — the only retry delay policy in the platform.
//
// TODO(you):
//  - [ ] delay = min(maxMs, baseMs * 2^attempt), then jitter within +-jitterRatio
//  - [ ] never negative; attempt 0-based; capped at maxMs AFTER jitter
//  - [ ] rng is injectable so tests are deterministic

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
