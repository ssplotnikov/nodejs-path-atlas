import { describe, expect, it } from 'vitest';

import { problemDetails } from '../src/index.js';

describe('problemDetails', () => {
  it('builds a problem+json body with the required fields', () => {
    const body = problemDetails({
      status: 400,
      code: 'VALIDATION_FAILED',
      title: 'Bad Request',
      traceId: 't-1',
    });

    expect(body).toEqual({
      type: 'https://atlas.local/problems/VALIDATION_FAILED',
      title: 'Bad Request',
      status: 400,
      code: 'VALIDATION_FAILED',
      traceId: 't-1',
    });
  });

  it('keeps field-level details when provided and omits them otherwise', () => {
    const withDetails = problemDetails({
      status: 400,
      code: 'VALIDATION_FAILED',
      title: 'Bad Request',
      traceId: 't-1',
      details: [{ field: 'lines', message: 'must not be empty' }],
    });
    expect(withDetails.details).toEqual([{ field: 'lines', message: 'must not be empty' }]);

    const without = problemDetails({
      status: 500,
      code: 'INTERNAL',
      title: 'Internal Server Error',
      traceId: 't-2',
    });
    expect(without.details).toBeUndefined();
  });
});
