// libs/platform-redis — public surface.
//
// TODO(you, stage stage 5): Cache client, distributed lock with fencing token, rate-limit primitives, idempotency store.
//
// Keep this file as the ONLY entry point. Rules:
//  - export interfaces/classes, never internal helpers
//  - no imports from apps/ or services/ (that would invert the dependency direction)
//  - no business concepts (Order, Invoice) — this is platform code

export {};
