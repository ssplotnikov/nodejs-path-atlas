import { describe, expect, it } from 'vitest';

import { createEnvelope } from '../src/index.js';

const ids = { next: () => 'evt-1' };

describe('createEnvelope', () => {
  it('builds a versioned envelope with generated eventId', () => {
    const env = createEnvelope(
      {
        eventType: 'OrderPlaced',
        tenantId: 't-1',
        correlationId: 'corr-1',
        causationId: null,
        occurredAt: new Date('2024-01-01T00:00:00.000Z'),
        payload: { orderId: 'o-1' },
      },
      ids,
    );

    expect(env).toEqual({
      eventId: 'evt-1',
      eventType: 'OrderPlaced',
      schemaVersion: 1,
      occurredAt: '2024-01-01T00:00:00.000Z',
      tenantId: 't-1',
      correlationId: 'corr-1',
      causationId: null,
      payload: { orderId: 'o-1' },
    });
  });

  it('honours an explicit schemaVersion', () => {
    const env = createEnvelope(
      {
        eventType: 'OrderPlaced',
        tenantId: 't-1',
        correlationId: 'corr-1',
        causationId: 'cmd-1',
        occurredAt: new Date('2024-01-01T00:00:00.000Z'),
        payload: {},
        schemaVersion: 2,
      },
      ids,
    );
    expect(env.schemaVersion).toBe(2);
    expect(env.causationId).toBe('cmd-1');
  });
});
