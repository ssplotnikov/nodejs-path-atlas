// services/notifications/src/modules/health/health.controller.ts
//
// WHAT      /health/live (no deps) and (TODO) /health/ready (checks DB/redis/broker).
// WHY HERE  probes are infrastructure-facing transport endpoints, not a business capability.
// WHY NOT   liveness that touches the DB: a DB blip restarts every healthy pod and turns an outage
//           into a restart storm; readiness without deps: traffic routed to a pod that cannot serve.
// RULES     live = process alive only; ready = 503 when any required dependency is down.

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
