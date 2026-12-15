// apps/bff-admin/src/modules/audit/api/controllers/audit.controller.ts
// WHAT      AuditController: transport entry for the audit slice.
// WHY HERE  api/controllers is the only place HTTP exists; DTO -> ONE use-case -> presenter.
// WHY NOT   business rules here: untestable without HTTP and unreachable for other callers.
// RULES     no entity passthrough, no upstream client calls, fixed status codes.
// TODO(you) inject GetAuditUseCase; return the presenter-built response.

import { Controller, Get } from '@nestjs/common';

@Controller('audit')
export class AuditController {
  @Get()
  get(): Promise<unknown> {
    return Promise.reject(new Error("TODO(you): implement AuditController.get"));
  }
}
