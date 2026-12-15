// apps/bff-web/src/modules/cart/application/use-cases/get-cart.use-case.ts
//
// WHAT      GetCartUseCase: composes upstream calls into one screen response.
// WHY HERE  application/ is the only layer that knows which services this screen calls.
// WHY NOT   in the controller: untestable without HTTP; in a service: composition is not a domain capability.
// RULES     parallel calls where independent; explicit partial-failure decision; every call has a timeout.
// TODO(you) inject CART_GATEWAY; map upstream data to the screen DTO.

import { Inject, Injectable } from '@nestjs/common';

import { CART_GATEWAY, type CartGateway } from '../ports/cart.gateway.js';

@Injectable()
export class GetCartUseCase {
  constructor(@Inject(CART_GATEWAY) private readonly gateway: CartGateway) {}

  execute(): Promise<unknown> {
    void this.gateway;
    return Promise.reject(new Error("TODO(you): implement GetCartUseCase.execute"));
  }
}
