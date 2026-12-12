import { Module } from '@nestjs/common';

/**
 * api-gateway composition root. Edge: routing, authN at the door, tenant resolution, rate limiting, request budget. No business logic, no DB.
 */
@Module({
  imports: [
    // TODO(you)

  ],
})
export class AppModule {}
