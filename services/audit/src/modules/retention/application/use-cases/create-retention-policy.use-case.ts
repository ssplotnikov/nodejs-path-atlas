// services/audit/src/modules/retention/application/use-cases/create-retention-policy.use-case.ts
//
// WHAT      CreateRetentionPolicyUseCase: create one RetentionPolicy aggregate.
// WHY HERE  application/: one public method, one transaction boundary, idempotency handled here.
// WHY NOT   logic in the controller: untestable without HTTP and unreachable for consumers/CLI.
// ORDER     1. authorize (policy check here too) 2. idempotency lookup 3. build aggregate invariants
//           4. ONE tx: save + outbox event 5. return; relay publishes afterwards.
// RULES     tenantId/actor from execution context only; DomainError for business rejections.
// TODO(you) inject the port(RETENTION_REPOSITORY), Clock, IdGenerator, UnitOfWork.

import { Inject, Injectable } from '@nestjs/common';

import { RETENTION_REPOSITORY, type RetentionPolicyRepository } from '../ports/retention-policy.repository.js';

@Injectable()
export class CreateRetentionPolicyUseCase {
  constructor(@Inject(RETENTION_REPOSITORY) private readonly repo: RetentionPolicyRepository) {}

  execute(command: unknown): Promise<unknown> {
    void command;
    void this.repo;
    return Promise.reject(new Error("TODO(you): implement CreateRetentionPolicyUseCase.execute"));
  }
}
