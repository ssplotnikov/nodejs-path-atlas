// apps/api-gateway/src/modules/tenancy/tenancy.module.ts
// WHAT      TenancyModule: resolves tenant from the verified token/host and sets the request context.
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
export class TenancyModule {}
