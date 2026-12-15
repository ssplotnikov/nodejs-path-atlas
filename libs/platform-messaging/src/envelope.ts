// Event envelope helpers: every published message carries ids needed for tracing and dedupe.
//
// TODO(you):
//  - [ ] createEnvelope fills eventId from IdGenerator
//  - [ ] causationId = id of the command/event that caused this one (null for entry points)
//  - [ ] schemaVersion defaults to 1; consumers reject unknown versions into DLQ
//  - [ ] occurredAt serialized as ISO string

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
