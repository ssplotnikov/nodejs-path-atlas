// services/notifications/src/modules/health/health.module.ts
//
// WHAT      HealthModule: wires the probe controller.
// WHY HERE  keeps probes out of feature modules so they cannot accidentally depend on business state.
// WHY NOT   health routes in AppModule: AppModule stays composition-only.

import { Module } from '@nestjs/common';

import { HealthController } from './health.controller.js';

@Module({
  controllers: [HealthController],
})
export class HealthModule {}
