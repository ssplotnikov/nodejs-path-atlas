// services/payments/src/modules/refunds/application/use-cases/create-refund.use-case.ts
//
// WHAT      CreateRefundUseCase: create one Refund aggregate.
// WHY HERE  application/: one public method, one transaction boundary, idempotency handled here.
// WHY NOT   logic in the controller: untestable without HTTP and unreachable for consumers/CLI.
// ORDER     1. authorize (policy check here too) 2. idempotency lookup 3. build aggregate invariants
//           4. ONE tx: save + outbox event 5. return; relay publishes afterwards.
// RULES     tenantId/actor from execution context only; DomainError for business rejections.
// TODO(you) inject the port(REFUNDS_REPOSITORY), Clock, IdGenerator, UnitOfWork.

import { Inject, Injectable } from '@nestjs/common';

import { REFUNDS_REPOSITORY, type RefundRepository } from '../ports/refund.repository.js';

@Injectable()
export class CreateRefundUseCase {
  constructor(@Inject(REFUNDS_REPOSITORY) private readonly repo: RefundRepository) {}

  execute(command: unknown): Promise<unknown> {
    void command;
    void this.repo;
    return Promise.reject(new Error("TODO(you): implement CreateRefundUseCase.execute"));
  }
}
