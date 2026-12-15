// apps/worker-scheduler/src/modules/scheduled-jobs/application/ports/scheduled-jobs.port.ts
//
// WHAT      ScheduledJobsPort + token: storage/lease/publisher needs of the scheduled-jobs job.
// WHY HERE  job orchestration depends on an interface; DB/broker adapters live in infrastructure/.
// RULES     lease/claim semantics explicit; job must be safe to run twice.

export interface ScheduledJobsPort {
  run(): Promise<number>;
}

export const SCHEDULED_JOBS_PORT = Symbol("SCHEDULED_JOBS_PORT");
