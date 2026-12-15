// libs/platform-resilience/src/index.ts
//
// WHAT      Public surface: retry/backoff/breaker primitives.
// WHY HERE  one retry policy shared by HTTP and broker paths.
// WHY NOT   ad-hoc retry loops per client.
// RULES     export interfaces/classes only; no imports from apps/ or services/; domain-free.

export { backoffDelay, type BackoffOptions } from './backoff.js';
