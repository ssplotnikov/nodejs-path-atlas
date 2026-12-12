import { Module } from '@nestjs/common';

/**
 * atlas-monolith composition root. THE product until stage 5: modular monolith with every bounded context inside. Extracted later via strangler.
 */
@Module({
  imports: [
    // TODO(you)
    // IdentityModule,
    // TenancyModule,
    // CatalogModule,
    // OrderingModule,
    // PaymentsModule,
    // NotificationsModule,
    // AuditModule,
    // AnalyticsModule,
  ],
})
export class AppModule {}
