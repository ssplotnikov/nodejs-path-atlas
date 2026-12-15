// apps/bff-web/src/modules/checkout/checkout.module.ts
// WHAT      CheckoutModule: wires the checkout composition slice.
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
export class CheckoutModule {}
