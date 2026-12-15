// apps/bff-admin/src/modules/tenants/application/use-cases/get-tenants.use-case.ts
//
// WHAT      GetTenantsUseCase: composes upstream calls into one screen response.
// WHY HERE  application/ is the only layer that knows which services this screen calls.
// WHY NOT   in the controller: untestable without HTTP; in a service: composition is not a domain capability.
// RULES     parallel calls where independent; explicit partial-failure decision; every call has a timeout.
// TODO(you) inject TENANTS_GATEWAY; map upstream data to the screen DTO.

import { Inject, Injectable } from '@nestjs/common';

import { TENANTS_GATEWAY, type TenantsGateway } from '../ports/tenants.gateway.js';

@Injectable()
export class GetTenantsUseCase {
  constructor(@Inject(TENANTS_GATEWAY) private readonly gateway: TenantsGateway) {}

  execute(): Promise<unknown> {
    void this.gateway;
    return Promise.reject(new Error("TODO(you): implement GetTenantsUseCase.execute"));
  }
}
