// apps/api-gateway/src/modules/routing/api/middleware/routing.middleware.ts
//
// WHAT      RoutingMiddleware: runs at the edge before routing.
// WHY HERE  api/middleware is transport-only; edge policy is single-purpose and testable.
// WHY NOT   in main.ts: untestable and invisible; in a service: this is edge, not business.
// RULES     fail open vs closed is an explicit decision written in README; no DB access.
// TODO(you) implement NestMiddleware; register in routing.module.ts.

import type { NestMiddleware } from '@nestjs/common';

export class RoutingMiddleware implements NestMiddleware {
  use(_req: unknown, _res: unknown, next: () => void): void {
    void _req;
    void _res;
    next();
  }
}
