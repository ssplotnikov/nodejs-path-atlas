// apps/worker-scheduler/src/modules/projection-refresh/application/ports/projection-refresh.port.ts
//
// WHAT      ProjectionRefreshPort + token: storage/lease/publisher needs of the projection-refresh job.
// WHY HERE  job orchestration depends on an interface; DB/broker adapters live in infrastructure/.
// RULES     lease/claim semantics explicit; job must be safe to run twice.

export interface ProjectionRefreshPort {
  run(): Promise<number>;
}

export const PROJECTION_REFRESH_PORT = Symbol("PROJECTION_REFRESH_PORT");
