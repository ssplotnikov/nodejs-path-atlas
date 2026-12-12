// libs/platform-telemetry — public surface.
//
// TODO(you, stage stage 6): OTel SDK init, span helpers, metric registry, W3C context propagation over HTTP and broker.
//
// Keep this file as the ONLY entry point. Rules:
//  - export interfaces/classes, never internal helpers
//  - no imports from apps/ or services/ (that would invert the dependency direction)
//  - no business concepts (Order, Invoice) — this is platform code

export {};
