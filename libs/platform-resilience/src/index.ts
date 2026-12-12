// libs/platform-resilience — public surface.
//
// TODO(you, stage stage 4): Policy primitives shared by HTTP and broker paths: backoff+jitter, breaker, bulkhead, timeout wrapper.
//
// Keep this file as the ONLY entry point. Rules:
//  - export interfaces/classes, never internal helpers
//  - no imports from apps/ or services/ (that would invert the dependency direction)
//  - no business concepts (Order, Invoice) — this is platform code

export {};
