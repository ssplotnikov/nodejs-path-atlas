// apps/api-gateway/src/modules/routing/routing.module.ts
// WHAT      RoutingModule: forwards /v1/* to the owning service with timeout, retry budget and trace propagation.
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
export class RoutingModule {}
