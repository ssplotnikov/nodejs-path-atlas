// apps/cli/src/main.ts
//
// WRITE THIS YOURSELF. Deliberately empty: the bootstrap is where operating decisions live.
//
// Checklist:
//  1. validate config -> crash on invalid (no silent defaults)
//  2. init telemetry before creating the app
//  3. create app, global pipes/filters, /v1 prefix, body limits, helmet
//  4. graceful shutdown: readiness false -> drain -> close clients -> exit 0
//  5. listen; log port + commit sha + env (never secrets)
//  6. CLI: subcommands (replay, requeue, seed, export) with --yes confirmation for destructive ops
//  7. CLI must be idempotent and print a machine-readable summary
