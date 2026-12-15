// services/tenancy/src/modules/subscriptions/application/use-cases/create-subscription.use-case.ts
//
// WHAT      CreateSubscriptionUseCase: create one Subscription aggregate.
// WHY HERE  application/: one public method, one transaction boundary, idempotency handled here.
// WHY NOT   logic in the controller: untestable without HTTP and unreachable for consumers/CLI.
// ORDER     1. authorize (policy check here too) 2. idempotency lookup 3. build aggregate invariants
//           4. ONE tx: save + outbox event 5. return; relay publishes afterwards.
// RULES     tenantId/actor from execution context only; DomainError for business rejections.
// TODO(you) inject the port(SUBSCRIPTIONS_REPOSITORY), Clock, IdGenerator, UnitOfWork.

import { Inject, Injectable } from '@nestjs/common';

import { SUBSCRIPTIONS_REPOSITORY, type SubscriptionRepository } from '../ports/subscription.repository.js';

@Injectable()
export class CreateSubscriptionUseCase {
  constructor(@Inject(SUBSCRIPTIONS_REPOSITORY) private readonly repo: SubscriptionRepository) {}

  execute(command: unknown): Promise<unknown> {
    void command;
    void this.repo;
    return Promise.reject(new Error("TODO(you): implement CreateSubscriptionUseCase.execute"));
  }
}
