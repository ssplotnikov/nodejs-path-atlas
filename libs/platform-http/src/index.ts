// libs/platform-http — public surface.
//
// TODO(you, stage stage 4): Resilient HTTP client for outbound calls: timeouts, retries with jitter, circuit breaker, bulkhead, problem+json helpers.
//
// Keep this file as the ONLY entry point. Rules:
//  - export interfaces/classes, never internal helpers
//  - no imports from apps/ or services/ (that would invert the dependency direction)
//  - no business concepts (Order, Invoice) — this is platform code

export {};
