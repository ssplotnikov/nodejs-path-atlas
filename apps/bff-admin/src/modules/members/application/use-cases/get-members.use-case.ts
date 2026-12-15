// apps/bff-admin/src/modules/members/application/use-cases/get-members.use-case.ts
//
// WHAT      GetMembersUseCase: composes upstream calls into one screen response.
// WHY HERE  application/ is the only layer that knows which services this screen calls.
// WHY NOT   in the controller: untestable without HTTP; in a service: composition is not a domain capability.
// RULES     parallel calls where independent; explicit partial-failure decision; every call has a timeout.
// TODO(you) inject MEMBERS_GATEWAY; map upstream data to the screen DTO.

import { Inject, Injectable } from '@nestjs/common';

import { MEMBERS_GATEWAY, type MembersGateway } from '../ports/members.gateway.js';

@Injectable()
export class GetMembersUseCase {
  constructor(@Inject(MEMBERS_GATEWAY) private readonly gateway: MembersGateway) {}

  execute(): Promise<unknown> {
    void this.gateway;
    return Promise.reject(new Error("TODO(you): implement GetMembersUseCase.execute"));
  }
}
