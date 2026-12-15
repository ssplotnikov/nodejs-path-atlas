// apps/bff-admin/src/modules/members/api/controllers/members.controller.ts
// WHAT      MemberController: transport entry for the members slice.
// WHY HERE  api/controllers is the only place HTTP exists; DTO -> ONE use-case -> presenter.
// WHY NOT   business rules here: untestable without HTTP and unreachable for other callers.
// RULES     no entity passthrough, no upstream client calls, fixed status codes.
// TODO(you) inject GetMemberUseCase; return the presenter-built response.

import { Controller, Get } from '@nestjs/common';

@Controller('members')
export class MemberController {
  @Get()
  get(): Promise<unknown> {
    return Promise.reject(new Error("TODO(you): implement MemberController.get"));
  }
}
