// libs/platform-resilience — public surface.
//
// Policy primitives shared by HTTP and broker paths: backoff+jitter, breaker, bulkhead, timeout wrapper.

export { backoffDelay, type BackoffOptions } from './backoff.js';
