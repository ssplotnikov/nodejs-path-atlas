// apps/api-gateway/src/modules/rate-limit/rate-limit.module.ts
// WHAT      RateLimitModule: per-tenant/per-route budgets at the edge (fail open vs closed is an explicit decision).
// WHY HERE  one vertical slice per capability; composition root only imports modules.
// WHY NOT   edge logic in main.ts: untestable and invisible
// TODO(you) add controllers/providers here as the slice is implemented.

import { Module } from '@nestjs/common';

@Module({
  imports: [],
  controllers: [],
  providers: [],
  exports: [],
})
export class RateLimitModule {}
