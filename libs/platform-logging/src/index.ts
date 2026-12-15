// libs/platform-logging/src/index.ts
//
// WHAT      Public surface: logger port + factory, PII redaction.
// WHY HERE  one logging implementation across 14 deployables.
// WHY NOT   per-service loggers: unsearchable logs.
// RULES     export interfaces/classes only; no imports from apps/ or services/; domain-free.

export { createLogger, type Logger, type LogLevel } from './logger.js';
export { redact, type LogFields } from './redact.js';
