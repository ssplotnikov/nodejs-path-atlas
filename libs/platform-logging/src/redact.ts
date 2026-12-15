// PII redaction for structured logs. Runs on every log record before it leaves the process.
//
// TODO(you):
//  - [ ] redact keys matching email/token/authorization/cookie/password/secret (case-insensitive)
//  - [ ] redact nested objects and arrays; never mutate the input
//  - [ ] value becomes '[REDACTED]'

export type LogFields = Readonly<Record<string, unknown>>;

export function redact(fields: LogFields): Record<string, unknown> {
  void fields;
  throw new Error('TODO(you): implement redact');
}
