// libs/platform-logging/src/logger.ts
//
// WHAT      Logger port + factory: JSON logs with correlation/tenant ids and redaction.
// WHY HERE  logging setup is identical in 14 deployables; drift here makes logs unusable across services.
// WHY NOT   console.log: unstructured, no levels, no correlation, no redaction (also banned by lint).
// RULES     level from validated config; correlationId+tenantId on every record from ALS context;
//           records go through redact(); never log request bodies wholesale.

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
