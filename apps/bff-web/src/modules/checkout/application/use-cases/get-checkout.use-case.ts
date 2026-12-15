// apps/bff-web/src/modules/checkout/application/use-cases/get-checkout.use-case.ts
//
// WHAT      GetCheckoutUseCase: composes upstream calls into one screen response.
// WHY HERE  application/ is the only layer that knows which services this screen calls.
// WHY NOT   in the controller: untestable without HTTP; in a service: composition is not a domain capability.
// RULES     parallel calls where independent; explicit partial-failure decision; every call has a timeout.
// TODO(you) inject CHECKOUT_GATEWAY; map upstream data to the screen DTO.

import { Inject, Injectable } from '@nestjs/common';

import { CHECKOUT_GATEWAY, type CheckoutGateway } from '../ports/checkout.gateway.js';

@Injectable()
export class GetCheckoutUseCase {
  constructor(@Inject(CHECKOUT_GATEWAY) private readonly gateway: CheckoutGateway) {}

  execute(): Promise<unknown> {
    void this.gateway;
    return Promise.reject(new Error("TODO(you): implement GetCheckoutUseCase.execute"));
  }
}
