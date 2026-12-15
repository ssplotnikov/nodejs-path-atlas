// apps/worker-scheduler/src/bootstrap/index.ts
//
// WHAT      Startup wiring for worker-scheduler: global pipes/filters, prefix, body limits, shutdown hooks.
// WHY HERE  bootstrap concerns run once around the app, not inside any feature module.
// WHY NOT   registering pipes/filters in AppModule providers: invisible ordering and untestable boot;
//           shutdown logic per module: partial drains.
// RULES     telemetry before app creation; SIGTERM: not-ready -> stop consumers -> drain -> close -> exit 0.

import type { INestApplication } from '@nestjs/common';

export function configureApp(app: INestApplication): void {
  void app;
  throw new Error('TODO(you): implement configureApp (see README.md in this folder)');
}
