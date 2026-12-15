// apps/bff-web/src/modules/catalog/api/controllers/catalog.controller.ts
// WHAT      CatalogController: transport entry for the catalog slice.
// WHY HERE  api/controllers is the only place HTTP exists; DTO -> ONE use-case -> presenter.
// WHY NOT   business rules here: untestable without HTTP and unreachable for other callers.
// RULES     no entity passthrough, no upstream client calls, fixed status codes.
// TODO(you) inject GetCatalogUseCase; return the presenter-built response.

import { Controller, Get } from '@nestjs/common';

@Controller('catalog')
export class CatalogController {
  @Get()
  get(): Promise<unknown> {
    return Promise.reject(new Error("TODO(you): implement CatalogController.get"));
  }
}
