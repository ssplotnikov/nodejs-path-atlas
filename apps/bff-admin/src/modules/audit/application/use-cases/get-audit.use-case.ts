// apps/bff-admin/src/modules/audit/application/use-cases/get-audit.use-case.ts
//
// WHAT      GetAuditUseCase: composes upstream calls into one screen response.
// WHY HERE  application/ is the only layer that knows which services this screen calls.
// WHY NOT   in the controller: untestable without HTTP; in a service: composition is not a domain capability.
// RULES     parallel calls where independent; explicit partial-failure decision; every call has a timeout.
// TODO(you) inject AUDIT_GATEWAY; map upstream data to the screen DTO.

import { Inject, Injectable } from '@nestjs/common';

import { AUDIT_GATEWAY, type AuditGateway } from '../ports/audit.gateway.js';

@Injectable()
export class GetAuditUseCase {
  constructor(@Inject(AUDIT_GATEWAY) private readonly gateway: AuditGateway) {}

  execute(): Promise<unknown> {
    void this.gateway;
    return Promise.reject(new Error("TODO(you): implement GetAuditUseCase.execute"));
  }
}
