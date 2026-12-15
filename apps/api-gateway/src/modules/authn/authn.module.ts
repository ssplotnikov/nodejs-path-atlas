// apps/api-gateway/src/modules/authn/authn.module.ts
// WHAT      AuthnModule: verifies JWT/JWKS at the door and rejects anonymous traffic before routing.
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
export class AuthnModule {}
