// services/analytics/src/modules/projections/application/use-cases/create-projection.use-case.ts
//
// WHAT      CreateProjectionUseCase: create one Projection aggregate.
// WHY HERE  application/: one public method, one transaction boundary, idempotency handled here.
// WHY NOT   logic in the controller: untestable without HTTP and unreachable for consumers/CLI.
// ORDER     1. authorize (policy check here too) 2. idempotency lookup 3. build aggregate invariants
//           4. ONE tx: save + outbox event 5. return; relay publishes afterwards.
// RULES     tenantId/actor from execution context only; DomainError for business rejections.
// TODO(you) inject the port(PROJECTIONS_REPOSITORY), Clock, IdGenerator, UnitOfWork.

import { Inject, Injectable } from '@nestjs/common';

import { PROJECTIONS_REPOSITORY, type ProjectionRepository } from '../ports/projection.repository.js';

@Injectable()
export class CreateProjectionUseCase {
  constructor(@Inject(PROJECTIONS_REPOSITORY) private readonly repo: ProjectionRepository) {}

  execute(command: unknown): Promise<unknown> {
    void command;
    void this.repo;
    return Promise.reject(new Error("TODO(you): implement CreateProjectionUseCase.execute"));
  }
}
