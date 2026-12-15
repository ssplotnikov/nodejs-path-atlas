// Cross-service event envelope — the wire contract shared by every publisher/consumer.
// Schema first: this file is the TS mirror of the AsyncAPI/JSON Schema; change both together.
//
// TODO(you): define the first domain event contract under src/events/ when stage 5 starts.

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
