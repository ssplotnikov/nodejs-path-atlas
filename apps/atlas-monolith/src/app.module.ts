import { Module } from '@nestjs/common';

import { OrderingModule } from './modules/ordering/ordering.module.js';

/**
 * atlas-monolith composition root. THE product until stage 5: modular monolith with every bounded context inside. Extracted later via strangler.
 *
 * This file only composes. No logic, no config, no feature code — every import here is a
 * capability, and every capability is a folder under src/modules/.
 */
@Module({
  imports: [
    OrderingModule,
    // TODO(you)
    // IdentityModule,
    // TenancyModule,
    // CatalogModule,
    // PaymentsModule,
    // NotificationsModule,
    // AuditModule,
    // AnalyticsModule,
  ],
})
export class AppModule {}
