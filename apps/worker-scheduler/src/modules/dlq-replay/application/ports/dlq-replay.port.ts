// apps/worker-scheduler/src/modules/dlq-replay/application/ports/dlq-replay.port.ts
//
// WHAT      DlqReplayPort + token: storage/lease/publisher needs of the dlq-replay job.
// WHY HERE  job orchestration depends on an interface; DB/broker adapters live in infrastructure/.
// RULES     lease/claim semantics explicit; job must be safe to run twice.

export interface DlqReplayPort {
  run(): Promise<number>;
}

export const DLQ_REPLAY_PORT = Symbol("DLQ_REPLAY_PORT");
