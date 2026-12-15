// services/ordering/src/modules/carts/application/use-cases/create-cart.use-case.ts
//
// WHAT      CreateCartUseCase: create one Cart aggregate.
// WHY HERE  application/: one public method, one transaction boundary, idempotency handled here.
// WHY NOT   logic in the controller: untestable without HTTP and unreachable for consumers/CLI.
// ORDER     1. authorize (policy check here too) 2. idempotency lookup 3. build aggregate invariants
//           4. ONE tx: save + outbox event 5. return; relay publishes afterwards.
// RULES     tenantId/actor from execution context only; DomainError for business rejections.
// TODO(you) inject the port(CARTS_REPOSITORY), Clock, IdGenerator, UnitOfWork.

import { Inject, Injectable } from '@nestjs/common';

import { CARTS_REPOSITORY, type CartRepository } from '../ports/cart.repository.js';

@Injectable()
export class CreateCartUseCase {
  constructor(@Inject(CARTS_REPOSITORY) private readonly repo: CartRepository) {}

  execute(command: unknown): Promise<unknown> {
    void command;
    void this.repo;
    return Promise.reject(new Error("TODO(you): implement CreateCartUseCase.execute"));
  }
}
