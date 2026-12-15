// libs/platform-logging/src/redact.ts
//
// WHAT      redact(): PII/secret masking for structured log records.
// WHY HERE  runs on every log line in every service: PII leak is a compliance incident, not a bug.
// WHY NOT   redact at each call site: one forgotten field leaks tokens/emails to the log store.
// RULES     key-name based (case-insensitive: email/token/authorization/cookie/password/secret),
//           recurse into objects/arrays, never mutate the input.
// TODO(you) implement + a test asserting no PII is logged end to end.

export type LogFields = Readonly<Record<string, unknown>>;

export function redact(fields: LogFields): Record<string, unknown> {
  void fields;
  throw new Error('TODO(you): implement redact');
}
