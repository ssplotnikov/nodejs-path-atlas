// apps/worker-scheduler/src/modules/scheduled-jobs/scheduled-jobs.module.ts
// WHAT      ScheduledJobsModule: cron triggers (projection refresh, retention, cleanup) registered once per leader.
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
export class ScheduledJobsModule {}
