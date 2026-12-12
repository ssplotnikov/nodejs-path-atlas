// services/notifications/src/config/env.schema.ts
//
// TODO(you): one schema for every environment variable this service reads.
// Rules:
//  - validate at boot; the process must refuse to start on an invalid value
//  - no `process.env` reads anywhere else in the codebase (lint rule)
//  - secrets have no defaults; booleans/numbers are parsed explicitly, never coerced implicitly
//  - export a typed config object (or a Nest provider) — not the raw env
//
// Fields this service needs first:
//   broker url, smtp/http provider creds, channel rate limits, template dir, dedupe window
export {};
