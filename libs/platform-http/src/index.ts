// libs/platform-http — public surface.
//
// Resilient HTTP client for outbound calls: timeouts, retries with jitter, circuit breaker,
// bulkhead, problem+json helpers.

export { problemDetails, type ProblemDetails, type ProblemDetailsInput } from './problem-details.js';
export type { HttpRequest, HttpResult, RequestPolicy, ResilientHttpClient } from './resilient-client.js';
