import { Module } from '@nestjs/common';

import { HealthModule } from './modules/health/health.module.js';

/**
 * bff-web composition root. Buyer-facing composition: screens, not domains. Aggregates a few service calls into one response; owns no data.
 */
@Module({
  imports: [
    HealthModule,
    // TODO(you)

  ],
})
export class AppModule {}
