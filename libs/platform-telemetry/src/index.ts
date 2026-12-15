// libs/platform-telemetry/src/index.ts
//
// WHAT      Public surface: telemetry init + span naming.
// WHY HERE  OTel bootstrap must be identical everywhere.
// WHY NOT   per-service exporter configs that drift.
// RULES     export interfaces/classes only; no imports from apps/ or services/; domain-free.

export { initTelemetry, spanName, type TelemetryOptions } from './telemetry.js';
