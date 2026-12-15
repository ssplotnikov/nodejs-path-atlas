// services/notifications/src/modules/deliveries/application/use-cases/create-delivery.use-case.ts
//
// WHAT      CreateDeliveryUseCase: create one Delivery aggregate.
// WHY HERE  application/: one public method, one transaction boundary, idempotency handled here.
// WHY NOT   logic in the controller: untestable without HTTP and unreachable for consumers/CLI.
// ORDER     1. authorize (policy check here too) 2. idempotency lookup 3. build aggregate invariants
//           4. ONE tx: save + outbox event 5. return; relay publishes afterwards.
// RULES     tenantId/actor from execution context only; DomainError for business rejections.
// TODO(you) inject the port(DELIVERIES_REPOSITORY), Clock, IdGenerator, UnitOfWork.

import { Inject, Injectable } from '@nestjs/common';

import { DELIVERIES_REPOSITORY, type DeliveryRepository } from '../ports/delivery.repository.js';

@Injectable()
export class CreateDeliveryUseCase {
  constructor(@Inject(DELIVERIES_REPOSITORY) private readonly repo: DeliveryRepository) {}

  execute(command: unknown): Promise<unknown> {
    void command;
    void this.repo;
    return Promise.reject(new Error("TODO(you): implement CreateDeliveryUseCase.execute"));
  }
}
