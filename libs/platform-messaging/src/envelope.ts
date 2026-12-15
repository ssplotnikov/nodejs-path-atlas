// libs/platform-messaging/src/envelope.ts
//
// WHAT      createEnvelope(): builds EventEnvelope with generated eventId and defaults.
// WHY HERE  every publisher needs the same ids (eventId, correlationId, causationId) filled the same way.
// WHY NOT   hand-built objects per publisher: one forgotten correlationId breaks tracing end to end.
// RULES     eventId from IdGenerator port (never randomUUID inline); occurredAt ISO string;
//           schemaVersion defaults to 1; causationId null only for entry points.

import type { EventEnvelope } from '@atlas/contracts';
import type { IdGenerator } from '@atlas/shared-kernel';

export interface CreateEnvelopeInput<TPayload> {
  readonly eventType: string;
  readonly tenantId: string;
  readonly correlationId: string;
  readonly causationId: string | null;
  readonly occurredAt: Date;
  readonly payload: TPayload;
  readonly schemaVersion?: number;
}

export function createEnvelope<TPayload>(
  input: CreateEnvelopeInput<TPayload>,
  ids: IdGenerator,
): EventEnvelope<TPayload> {
  void input;
  void ids;
  throw new Error('TODO(you): implement createEnvelope');
}
