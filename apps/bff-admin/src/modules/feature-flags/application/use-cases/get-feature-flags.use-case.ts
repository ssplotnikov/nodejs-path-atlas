// apps/bff-admin/src/modules/feature-flags/application/use-cases/get-feature-flags.use-case.ts
//
// WHAT      GetFeatureFlagsUseCase: composes upstream calls into one screen response.
// WHY HERE  application/ is the only layer that knows which services this screen calls.
// WHY NOT   in the controller: untestable without HTTP; in a service: composition is not a domain capability.
// RULES     parallel calls where independent; explicit partial-failure decision; every call has a timeout.
// TODO(you) inject FEATURE_FLAGS_GATEWAY; map upstream data to the screen DTO.

import { Inject, Injectable } from '@nestjs/common';

import { FEATURE_FLAGS_GATEWAY, type FeatureFlagsGateway } from '../ports/feature-flags.gateway.js';

@Injectable()
export class GetFeatureFlagsUseCase {
  constructor(@Inject(FEATURE_FLAGS_GATEWAY) private readonly gateway: FeatureFlagsGateway) {}

  execute(): Promise<unknown> {
    void this.gateway;
    return Promise.reject(new Error("TODO(you): implement GetFeatureFlagsUseCase.execute"));
  }
}
