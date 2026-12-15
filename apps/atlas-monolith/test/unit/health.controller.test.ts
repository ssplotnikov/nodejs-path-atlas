import { describe, expect, it } from 'vitest';

import { HealthController } from '../../src/modules/health/health.controller.js';

describe('atlas-monolith HealthController', () => {
  it('/health/live returns ok without dependencies', () => {
    expect(new HealthController().live()).toEqual({ status: 'ok' });
  });
});
