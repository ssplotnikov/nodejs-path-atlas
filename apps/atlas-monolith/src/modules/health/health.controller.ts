// Health endpoints for atlas-monolith.
// /health/live: no dependencies, process is alive -> 200.
// TODO(you): add /health/ready that checks DB/redis/broker and returns 503 when down.

import { Controller, Get } from '@nestjs/common';

export interface LiveResponse {
  readonly status: 'ok';
}

@Controller('health')
export class HealthController {
  @Get('live')
  live(): LiveResponse {
    return { status: 'ok' };
  }
}
