// libs/platform-feature-flags — public surface.
//
// TODO(you, stage stage 5): Runtime flags and experiment assignment: per tenant, per percentage, deterministic hashing, kill-switch semantics.
//
// Keep this file as the ONLY entry point. Rules:
//  - export interfaces/classes, never internal helpers
//  - no imports from apps/ or services/ (that would invert the dependency direction)
//  - no business concepts (Order, Invoice) — this is platform code

export {};
