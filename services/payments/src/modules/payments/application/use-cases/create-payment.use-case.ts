// services/payments/src/modules/payments/application/use-cases/create-payment.use-case.ts
//
// WHAT      CreatePaymentUseCase: create one Payment aggregate.
// WHY HERE  application/: one public method, one transaction boundary, idempotency handled here.
// WHY NOT   logic in the controller: untestable without HTTP and unreachable for consumers/CLI.
// ORDER     1. authorize (policy check here too) 2. idempotency lookup 3. build aggregate invariants
//           4. ONE tx: save + outbox event 5. return; relay publishes afterwards.
// RULES     tenantId/actor from execution context only; DomainError for business rejections.
// TODO(you) inject the port(PAYMENTS_REPOSITORY), Clock, IdGenerator, UnitOfWork.

import { Inject, Injectable } from '@nestjs/common';

import { PAYMENTS_REPOSITORY, type PaymentRepository } from '../ports/payment.repository.js';

@Injectable()
export class CreatePaymentUseCase {
  constructor(@Inject(PAYMENTS_REPOSITORY) private readonly repo: PaymentRepository) {}

  execute(command: unknown): Promise<unknown> {
    void command;
    void this.repo;
    return Promise.reject(new Error("TODO(you): implement CreatePaymentUseCase.execute"));
  }
}
