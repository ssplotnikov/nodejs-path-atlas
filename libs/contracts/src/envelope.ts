// libs/contracts/src/envelope.ts
//
// WHAT      EventEnvelope<T>: the wire format every published message and consumer must agree on.
// WHY HERE  contracts/ is the ONLY place cross-service wire formats live, versioned before code.
// WHY NOT   envelope type in shared-kernel: shared-kernel is in-process concepts, not wire formats;
//           a change there would silently break every service instead of versioning the contract.
// RULES     schema first (AsyncAPI/JSON Schema + this type together), additive changes only,
//           schemaVersion bump for breaking changes; consumers reject unknown versions into DLQ.
// TODO(you, stage 5) add src/events/*.ts per event + a CI breaking-change check.

export const EVENT_ENVELOPE_VERSION = 1 as const;

export interface EventEnvelope<T = unknown> {
  readonly eventId: string;
  readonly eventType: string;
  readonly schemaVersion: number;
  readonly occurredAt: string;
  readonly tenantId: string;
  readonly correlationId: string;
  readonly causationId: string | null;
  readonly payload: T;
}
