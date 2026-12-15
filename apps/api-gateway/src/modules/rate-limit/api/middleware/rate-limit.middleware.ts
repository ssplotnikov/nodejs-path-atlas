// apps/api-gateway/src/modules/rate-limit/api/middleware/rate-limit.middleware.ts
//
// WHAT      RateLimitMiddleware: runs at the edge before routing.
// WHY HERE  api/middleware is transport-only; edge policy is single-purpose and testable.
// WHY NOT   in main.ts: untestable and invisible; in a service: this is edge, not business.
// RULES     fail open vs closed is an explicit decision written in README; no DB access.
// TODO(you) implement NestMiddleware; register in rate-limit.module.ts.

import type { NestMiddleware } from '@nestjs/common';

export class RateLimitMiddleware implements NestMiddleware {
  use(_req: unknown, _res: unknown, next: () => void): void {
    void _req;
    void _res;
    next();
  }
}
