// apps/worker-scheduler/src/modules/outbox-relay/application/ports/outbox-relay.port.ts
//
// WHAT      OutboxRelayPort + token: storage/lease/publisher needs of the outbox-relay job.
// WHY HERE  job orchestration depends on an interface; DB/broker adapters live in infrastructure/.
// RULES     lease/claim semantics explicit; job must be safe to run twice.

export interface OutboxRelayPort {
  run(): Promise<number>;
}

export const OUTBOX_RELAY_PORT = Symbol("OUTBOX_RELAY_PORT");
