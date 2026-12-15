// libs/platform-messaging/src/index.ts
//
// WHAT      Public surface: event envelope helper (publisher/consumer base to come).
// WHY HERE  messaging primitives are shared by every async path.
// WHY NOT   broker SDK calls scattered in use-cases.
// RULES     export interfaces/classes only; no imports from apps/ or services/; domain-free.

export { createEnvelope, type CreateEnvelopeInput } from './envelope.js';
