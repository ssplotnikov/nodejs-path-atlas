// apps/bff-web/src/modules/cart/api/controllers/cart.controller.ts
// WHAT      CartController: transport entry for the cart slice.
// WHY HERE  api/controllers is the only place HTTP exists; DTO -> ONE use-case -> presenter.
// WHY NOT   business rules here: untestable without HTTP and unreachable for other callers.
// RULES     no entity passthrough, no upstream client calls, fixed status codes.
// TODO(you) inject GetCartUseCase; return the presenter-built response.

import { Controller, Get } from '@nestjs/common';

@Controller('cart')
export class CartController {
  @Get()
  get(): Promise<unknown> {
    return Promise.reject(new Error("TODO(you): implement CartController.get"));
  }
}
