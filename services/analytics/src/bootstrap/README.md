# bootstrap

Startup concerns that run before/around the Nest app: config validation, telemetry init, shutdown hooks.

**Belongs here**
- index.ts — one bootstrap(env) entry called from main.ts
- observability.bootstrap.ts — OTel init BEFORE the app exists
- validation.bootstrap.ts — global ValidationPipe registration

**Does NOT belong here**
- business logic, feature code
- process.env reads (use @atlas/platform-config)
- route handlers

**TODO(you)**
- [ ] initialize telemetry before NestFactory.create
- [ ] register global pipes/filters here, not in modules
- [ ] wire SIGTERM drain: not-ready -> stop consumers -> close pools -> exit 0
