// apps/bff-admin/src/modules/feature-flags/api/controllers/feature-flags.controller.ts
// WHAT      FeatureFlagsController: transport entry for the feature-flags slice.
// WHY HERE  api/controllers is the only place HTTP exists; DTO -> ONE use-case -> presenter.
// WHY NOT   business rules here: untestable without HTTP and unreachable for other callers.
// RULES     no entity passthrough, no upstream client calls, fixed status codes.
// TODO(you) inject GetFeatureFlagsUseCase; return the presenter-built response.

import { Controller, Get } from '@nestjs/common';

@Controller('feature-flags')
export class FeatureFlagsController {
  @Get()
  get(): Promise<unknown> {
    return Promise.reject(new Error("TODO(you): implement FeatureFlagsController.get"));
  }
}
