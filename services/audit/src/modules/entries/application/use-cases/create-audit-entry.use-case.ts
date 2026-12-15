// services/audit/src/modules/entries/application/use-cases/create-audit-entry.use-case.ts
//
// WHAT      CreateAuditEntryUseCase: create one AuditEntry aggregate.
// WHY HERE  application/: one public method, one transaction boundary, idempotency handled here.
// WHY NOT   logic in the controller: untestable without HTTP and unreachable for consumers/CLI.
// ORDER     1. authorize (policy check here too) 2. idempotency lookup 3. build aggregate invariants
//           4. ONE tx: save + outbox event 5. return; relay publishes afterwards.
// RULES     tenantId/actor from execution context only; DomainError for business rejections.
// TODO(you) inject the port(ENTRIES_REPOSITORY), Clock, IdGenerator, UnitOfWork.

import { Inject, Injectable } from '@nestjs/common';

import { ENTRIES_REPOSITORY, type AuditEntryRepository } from '../ports/audit-entry.repository.js';

@Injectable()
export class CreateAuditEntryUseCase {
  constructor(@Inject(ENTRIES_REPOSITORY) private readonly repo: AuditEntryRepository) {}

  execute(command: unknown): Promise<unknown> {
    void command;
    void this.repo;
    return Promise.reject(new Error("TODO(you): implement CreateAuditEntryUseCase.execute"));
  }
}
