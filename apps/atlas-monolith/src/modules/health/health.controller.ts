// Health endpoints — skeleton for step 9.
// /health/live: no dependencies, process is alive -> 200.
// /health/ready: checks DB/redis/broker -> 503 when a dependency is down. TODO(you, step 9).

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
