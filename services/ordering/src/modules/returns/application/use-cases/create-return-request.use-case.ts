// services/ordering/src/modules/returns/application/use-cases/create-return-request.use-case.ts
//
// WHAT      CreateReturnRequestUseCase: create one ReturnRequest aggregate.
// WHY HERE  application/: one public method, one transaction boundary, idempotency handled here.
// WHY NOT   logic in the controller: untestable without HTTP and unreachable for consumers/CLI.
// ORDER     1. authorize (policy check here too) 2. idempotency lookup 3. build aggregate invariants
//           4. ONE tx: save + outbox event 5. return; relay publishes afterwards.
// RULES     tenantId/actor from execution context only; DomainError for business rejections.
// TODO(you) inject the port(RETURNS_REPOSITORY), Clock, IdGenerator, UnitOfWork.

import { Inject, Injectable } from '@nestjs/common';

import { RETURNS_REPOSITORY, type ReturnRequestRepository } from '../ports/return-request.repository.js';

@Injectable()
export class CreateReturnRequestUseCase {
  constructor(@Inject(RETURNS_REPOSITORY) private readonly repo: ReturnRequestRepository) {}

  execute(command: unknown): Promise<unknown> {
    void command;
    void this.repo;
    return Promise.reject(new Error("TODO(you): implement CreateReturnRequestUseCase.execute"));
  }
}
