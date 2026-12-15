// apps/worker-scheduler/src/modules/dlq-replay/dlq-replay.module.ts
// WHAT      DlqReplayModule: replays dead-lettered messages on demand/ schedule with audit.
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
export class DlqReplayModule {}
