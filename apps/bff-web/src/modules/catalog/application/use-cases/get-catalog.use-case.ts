// apps/bff-web/src/modules/catalog/application/use-cases/get-catalog.use-case.ts
//
// WHAT      GetCatalogUseCase: composes upstream calls into one screen response.
// WHY HERE  application/ is the only layer that knows which services this screen calls.
// WHY NOT   in the controller: untestable without HTTP; in a service: composition is not a domain capability.
// RULES     parallel calls where independent; explicit partial-failure decision; every call has a timeout.
// TODO(you) inject CATALOG_GATEWAY; map upstream data to the screen DTO.

import { Inject, Injectable } from '@nestjs/common';

import { CATALOG_GATEWAY, type CatalogGateway } from '../ports/catalog.gateway.js';

@Injectable()
export class GetCatalogUseCase {
  constructor(@Inject(CATALOG_GATEWAY) private readonly gateway: CatalogGateway) {}

  execute(): Promise<unknown> {
    void this.gateway;
    return Promise.reject(new Error("TODO(you): implement GetCatalogUseCase.execute"));
  }
}
