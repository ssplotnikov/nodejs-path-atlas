// apps/bff-web/src/modules/orders/application/use-cases/get-orders.use-case.ts
//
// WHAT      GetOrdersUseCase: composes upstream calls into one screen response.
// WHY HERE  application/ is the only layer that knows which services this screen calls.
// WHY NOT   in the controller: untestable without HTTP; in a service: composition is not a domain capability.
// RULES     parallel calls where independent; explicit partial-failure decision; every call has a timeout.
// TODO(you) inject ORDERS_GATEWAY; map upstream data to the screen DTO.

import { Inject, Injectable } from '@nestjs/common';

import { ORDERS_GATEWAY, type OrdersGateway } from '../ports/orders.gateway.js';

@Injectable()
export class GetOrdersUseCase {
  constructor(@Inject(ORDERS_GATEWAY) private readonly gateway: OrdersGateway) {}

  execute(): Promise<unknown> {
    void this.gateway;
    return Promise.reject(new Error("TODO(you): implement GetOrdersUseCase.execute"));
  }
}
