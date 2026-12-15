// libs/contracts — public surface.
//
// OpenAPI + AsyncAPI/JSON Schema + generated types and clients. The ONLY place cross-service
// wire formats live. Schema first, code second.
//
// Keep this file as the ONLY entry point. Rules:
//  - export interfaces/classes, never internal helpers
//  - no imports from apps/ or services/ (that would invert the dependency direction)
//  - no business concepts beyond wire formats

export { EVENT_ENVELOPE_VERSION, type EventEnvelope } from './envelope.js';
