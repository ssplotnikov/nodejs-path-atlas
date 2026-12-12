import { Module } from '@nestjs/common';

/**
 * Capability: subscriptions (service: tenancy).
 *
 * Fill in this order, never all at once:
 *   domain/entities + value objects + policies  ->  domain unit tests (zero mocks)
 *   application/ports (repository, clock, id, outbox) + use-case  ->  use-case tests with fake ports
 *   infrastructure/ adapter + mapper  ->  integration test on Testcontainers
 *   api/ controller + DTO + presenter  ->  e2e test (status codes, validation, authz matrix)
 *
 * This module exports ONLY what other modules may use: its ports and query contracts.
 */
@Module({
  imports: [],
  controllers: [],
  providers: [],
  exports: [],
})
export class SubscriptionsModule {}
