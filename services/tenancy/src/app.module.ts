import { Module } from '@nestjs/common';

/**
 * Composition root for the tenancy service. Nothing but wiring belongs here.
 *
 * Wire in this order once the pieces exist:
 *   platform config (validated) -> platform logging/telemetry -> data access -> outbox/messaging
 *   -> feature modules -> health module
 *
 * ADR checkpoints for this service: multi-tenancy model, idempotency strategy, event envelope.
 */
@Module({
  imports: [
    // TODO(you): ConfigModule/typed config
    // TODO(you): platform modules (postgres, redis, messaging, telemetry providers)
    // TODO(you, stage 3): feature modules below
    // TenantsModule,
    // SubscriptionsModule,
    // QuotasModule,
  ],
})
export class AppModule {}
