// services/catalog/src/modules/products/application/use-cases/create-product.use-case.ts
//
// WHAT      CreateProductUseCase: create one Product aggregate.
// WHY HERE  application/: one public method, one transaction boundary, idempotency handled here.
// WHY NOT   logic in the controller: untestable without HTTP and unreachable for consumers/CLI.
// ORDER     1. authorize (policy check here too) 2. idempotency lookup 3. build aggregate invariants
//           4. ONE tx: save + outbox event 5. return; relay publishes afterwards.
// RULES     tenantId/actor from execution context only; DomainError for business rejections.
// TODO(you) inject the port(PRODUCTS_REPOSITORY), Clock, IdGenerator, UnitOfWork.

import { Inject, Injectable } from '@nestjs/common';

import { PRODUCTS_REPOSITORY, type ProductRepository } from '../ports/product.repository.js';

@Injectable()
export class CreateProductUseCase {
  constructor(@Inject(PRODUCTS_REPOSITORY) private readonly repo: ProductRepository) {}

  execute(command: unknown): Promise<unknown> {
    void command;
    void this.repo;
    return Promise.reject(new Error("TODO(you): implement CreateProductUseCase.execute"));
  }
}
