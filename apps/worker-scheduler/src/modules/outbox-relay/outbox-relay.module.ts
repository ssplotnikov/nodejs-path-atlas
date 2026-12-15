// apps/worker-scheduler/src/modules/outbox-relay/outbox-relay.module.ts
// WHAT      OutboxRelayModule: polls outbox rows, publishes to the broker, marks published_at (single leader).
// WHY HERE  one vertical slice per capability; composition root only imports modules.
// WHY NOT   running jobs inside the API process: scale/coupling and no single leader
// TODO(you) add controllers/providers here as the slice is implemented.

import { Module } from '@nestjs/common';

@Module({
  imports: [],
  controllers: [],
  providers: [],
  exports: [],
})
export class OutboxRelayModule {}
