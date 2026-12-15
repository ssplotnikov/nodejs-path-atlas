// Structured logger port: JSON logs, request/correlation/tenant id, redaction, level per env.
//
// TODO(you):
//  - [ ] pino setup with level from config
//  - [ ] correlationId + tenantId fields on every record (from AsyncLocalStorage context)
//  - [ ] redaction wired through redact()
//  - [ ] a test that asserts no PII is logged

export type LogLevel = 'fatal' | 'error' | 'warn' | 'info' | 'debug' | 'trace';

export interface Logger {
  info(fields: Record<string, unknown>, message: string): void;
  warn(fields: Record<string, unknown>, message: string): void;
  error(fields: Record<string, unknown>, message: string): void;
  debug(fields: Record<string, unknown>, message: string): void;
}

export function createLogger(serviceName: string, level: LogLevel): Logger {
  void serviceName;
  void level;
  throw new Error('TODO(you): implement createLogger');
}
