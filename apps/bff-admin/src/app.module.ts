import { Module } from '@nestjs/common';

import { HealthModule } from './modules/health/health.module.js';

/**
 * bff-admin composition root. Internal ops composition (tenant admins, support). Every action here is audited; no direct DB access.
 */
@Module({
  imports: [
    HealthModule,
    // TODO(you)

  ],
})
export class AppModule {}
