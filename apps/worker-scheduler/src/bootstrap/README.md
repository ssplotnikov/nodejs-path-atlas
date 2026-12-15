# bootstrap

Startup concerns for worker-scheduler: config validation, telemetry init, shutdown hooks.

**Belongs here**
- index.ts — bootstrap(env) called from main.ts
- validation.bootstrap.ts — global pipes
- observability.bootstrap.ts — OTel init before the app exists

**Does NOT belong here**
- business logic, feature code
- process.env reads (use @atlas/platform-config)

**TODO(you)**
- [ ] initialize telemetry before NestFactory.create
- [ ] register global pipes/filters here
- [ ] SIGTERM: not-ready -> drain -> close clients -> exit 0
