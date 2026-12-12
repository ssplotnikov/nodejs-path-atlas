// libs/platform-logging — public surface.
//
// TODO(you, stage stage 1): pino setup: JSON logs, request id, correlation id, tenant id, PII redaction, level per env.
//
// Keep this file as the ONLY entry point. Rules:
//  - export interfaces/classes, never internal helpers
//  - no imports from apps/ or services/ (that would invert the dependency direction)
//  - no business concepts (Order, Invoice) — this is platform code

export {};
