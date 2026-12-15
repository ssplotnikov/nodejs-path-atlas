// services/tenancy/src/modules/quotas/application/use-cases/create-quota.use-case.ts
//
// WHAT      CreateQuotaUseCase: create one Quota aggregate.
// WHY HERE  application/: one public method, one transaction boundary, idempotency handled here.
// WHY NOT   logic in the controller: untestable without HTTP and unreachable for consumers/CLI.
// ORDER     1. authorize (policy check here too) 2. idempotency lookup 3. build aggregate invariants
//           4. ONE tx: save + outbox event 5. return; relay publishes afterwards.
// RULES     tenantId/actor from execution context only; DomainError for business rejections.
// TODO(you) inject the port(QUOTAS_REPOSITORY), Clock, IdGenerator, UnitOfWork.

import { Inject, Injectable } from '@nestjs/common';

import { QUOTAS_REPOSITORY, type QuotaRepository } from '../ports/quota.repository.js';

@Injectable()
export class CreateQuotaUseCase {
  constructor(@Inject(QUOTAS_REPOSITORY) private readonly repo: QuotaRepository) {}

  execute(command: unknown): Promise<unknown> {
    void command;
    void this.repo;
    return Promise.reject(new Error("TODO(you): implement CreateQuotaUseCase.execute"));
  }
}
