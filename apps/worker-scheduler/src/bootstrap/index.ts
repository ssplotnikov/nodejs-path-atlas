// Startup concerns for worker-scheduler: global pipes/filters, prefix, body limits, shutdown hooks.
//
// TODO(you):
//  - [ ] configureApp(app): ValidationPipe (whitelist, forbidNonWhitelisted, transform),
//        problem+json exception filter, /v1 prefix, body limit, helmet
//  - [ ] initTelemetry(): OTel SDK BEFORE NestFactory.create
//  - [ ] registerShutdown(app): SIGTERM -> not-ready -> stop consumers -> drain -> close pools -> exit 0

import type { INestApplication } from '@nestjs/common';

export function configureApp(app: INestApplication): void {
  void app;
  throw new Error('TODO(you): implement configureApp (see README.md in this folder)');
}
