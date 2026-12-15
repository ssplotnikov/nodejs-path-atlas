import { Module } from '@nestjs/common';

import { HealthModule } from './modules/health/health.module.js';

/**
 * api-gateway composition root. Edge: routing, authN at the door, tenant resolution, rate limiting, request budget. No business logic, no DB.
 */
@Module({
  imports: [
    HealthModule,
    // TODO(you)

  ],
})
export class AppModule {}
