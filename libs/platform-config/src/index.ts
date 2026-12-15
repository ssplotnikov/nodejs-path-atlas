// libs/platform-config — public surface.
//
// Typed, validated configuration loading: process.env is read exactly once, here.
// Apps refuse to start on invalid config.
//
// Keep this file as the ONLY entry point. Rules:
//  - export interfaces/classes, never internal helpers
//  - no imports from apps/ or services/ (that would invert the dependency direction)
//  - no business concepts (Order, Invoice) — this is platform code

export { readProcessEnv, type RawEnv } from './env.js';
