// services/catalog/src/modules/pricing/application/use-cases/create-price-rule.use-case.ts
//
// WHAT      CreatePriceRuleUseCase: create one PriceRule aggregate.
// WHY HERE  application/: one public method, one transaction boundary, idempotency handled here.
// WHY NOT   logic in the controller: untestable without HTTP and unreachable for consumers/CLI.
// ORDER     1. authorize (policy check here too) 2. idempotency lookup 3. build aggregate invariants
//           4. ONE tx: save + outbox event 5. return; relay publishes afterwards.
// RULES     tenantId/actor from execution context only; DomainError for business rejections.
// TODO(you) inject the port(PRICING_REPOSITORY), Clock, IdGenerator, UnitOfWork.

import { Inject, Injectable } from '@nestjs/common';

import { PRICING_REPOSITORY, type PriceRuleRepository } from '../ports/price-rule.repository.js';

@Injectable()
export class CreatePriceRuleUseCase {
  constructor(@Inject(PRICING_REPOSITORY) private readonly repo: PriceRuleRepository) {}

  execute(command: unknown): Promise<unknown> {
    void command;
    void this.repo;
    return Promise.reject(new Error("TODO(you): implement CreatePriceRuleUseCase.execute"));
  }
}
