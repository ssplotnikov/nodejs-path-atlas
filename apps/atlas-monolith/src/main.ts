// apps/atlas-monolith/src/main.ts — bootstrap skeleton (step 8, YOU WRITE).
//
// TODO(you, step 8):
//  - [ ] read env via readProcessEnv() from @atlas/platform-config
//  - [ ] parseEnv(env); on InvalidEnvError -> print the one line to stderr, process.exit(1)
//  - [ ] create app: NestFactory.create(AppModule, { logger: ... }), app.use(helmet())
//  - [ ] global pipes/filters (step 9), /v1 prefix, body limits
//  - [ ] init telemetry before creating the app (stage 5, step 41)
//  - [ ] graceful shutdown: readiness false -> drain -> close clients -> exit 0 (step 36)
//  - [ ] listen(env.PORT); log port + commit sha + env (never secrets)
//  - [ ] 'reflect-metadata' import at the top

export {};
