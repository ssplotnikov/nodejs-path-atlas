// services/notifications/src/main.ts
//
// WRITE THIS YOURSELF — it is deliberately empty. It is ~40 lines and it encodes your operating
// decisions, so copying it from a tutorial defeats the purpose.
//
// Checklist (in this order, each line is a decision in docs/04 §7):
//  1. load + validate config; crash loudly on invalid env (no defaults for secrets)
//  2. initialise telemetry BEFORE creating the Nest app (so boot spans exist)
//  3. create the app from AppModule
//  4. register: global validation pipe (whitelist, forbidNonWhitelisted, transform:false/true per DTO),
//     global exception filter (problem+json), global prefix (/v1), body limit, helmet
//  5. enable shutdown hooks; on SIGTERM: mark not-ready -> stop consumers -> drain -> close pools
//  6. start listening on config.port; log the resolved port + commit sha + env (no secrets)
//  7. handle startup failures: exit non-zero with a single structured error line
//
// Exit criteria for stage 4:
//   - kill -SIGTERM while a request is in flight => request completes, process exits 0
//   - /health/live answers without touching the DB, /health/ready fails when the DB is down
//   - a boot with a missing required env var exits non-zero in under 2s
