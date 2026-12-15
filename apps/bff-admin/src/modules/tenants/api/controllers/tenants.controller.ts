// apps/bff-admin/src/modules/tenants/api/controllers/tenants.controller.ts
// WHAT      TenantController: transport entry for the tenants slice.
// WHY HERE  api/controllers is the only place HTTP exists; DTO -> ONE use-case -> presenter.
// WHY NOT   business rules here: untestable without HTTP and unreachable for other callers.
// RULES     no entity passthrough, no upstream client calls, fixed status codes.
// TODO(you) inject GetTenantUseCase; return the presenter-built response.

import { Controller, Get } from '@nestjs/common';

@Controller('tenants')
export class TenantController {
  @Get()
  get(): Promise<unknown> {
    return Promise.reject(new Error("TODO(you): implement TenantController.get"));
  }
}
