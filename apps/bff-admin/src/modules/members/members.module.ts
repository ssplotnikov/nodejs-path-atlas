// apps/bff-admin/src/modules/members/members.module.ts
// WHAT      MembersModule: wires the members composition slice.
// WHY HERE  one vertical slice per screen; composition root only imports modules.
// WHY NOT   one giant BFF controller: screens change independently and collide.
// TODO(you) add controllers/providers here as the slice is implemented.

import { Module } from '@nestjs/common';

@Module({
  imports: [],
  controllers: [],
  providers: [],
  exports: [],
})
export class MembersModule {}
