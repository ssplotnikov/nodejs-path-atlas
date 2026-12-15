// apps/bff-web/src/modules/checkout/api/controllers/checkout.controller.ts
// WHAT      CheckoutController: transport entry for the checkout slice.
// WHY HERE  api/controllers is the only place HTTP exists; DTO -> ONE use-case -> presenter.
// WHY NOT   business rules here: untestable without HTTP and unreachable for other callers.
// RULES     no entity passthrough, no upstream client calls, fixed status codes.
// TODO(you) inject GetCheckoutUseCase; return the presenter-built response.

import { Controller, Get } from '@nestjs/common';

@Controller('checkout')
export class CheckoutController {
  @Get()
  get(): Promise<unknown> {
    return Promise.reject(new Error("TODO(you): implement CheckoutController.get"));
  }
}
