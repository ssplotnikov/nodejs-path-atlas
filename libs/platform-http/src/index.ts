// libs/platform-http/src/index.ts
//
// WHAT      Public surface: problem+json builder and resilient HTTP client types.
// WHY HERE  shared HTTP policies keep edge behaviour consistent.
// WHY NOT   per-app error shapes or raw fetch calls.
// RULES     export interfaces/classes only; no imports from apps/ or services/; domain-free.

export { problemDetails, type ProblemDetails, type ProblemDetailsInput } from './problem-details.js';
export type { HttpRequest, HttpResult, RequestPolicy, ResilientHttpClient } from './resilient-client.js';
