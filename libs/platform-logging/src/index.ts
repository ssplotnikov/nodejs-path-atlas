// libs/platform-logging — public surface.
//
// pino setup: JSON logs, request id, correlation id, tenant id, PII redaction, level per env.

export { createLogger, type Logger, type LogLevel } from './logger.js';
export { redact, type LogFields } from './redact.js';
