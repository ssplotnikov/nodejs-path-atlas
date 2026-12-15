// libs/contracts/src/index.ts
//
// WHAT      Public surface of cross-service wire contracts (envelope, events).
// WHY HERE  contracts/ is the only home for wire formats shared between services.
// WHY NOT   re-exporting domain models from shared-kernel: those are in-process concepts, not contracts.
// RULES     export interfaces/classes only; no imports from apps/ or services/; domain-free.

export { EVENT_ENVELOPE_VERSION, type EventEnvelope } from './envelope.js';
