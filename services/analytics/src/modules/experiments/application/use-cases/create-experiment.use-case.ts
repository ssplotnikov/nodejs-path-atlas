// services/analytics/src/modules/experiments/application/use-cases/create-experiment.use-case.ts
//
// WHAT      CreateExperimentUseCase: create one Experiment aggregate.
// WHY HERE  application/: one public method, one transaction boundary, idempotency handled here.
// WHY NOT   logic in the controller: untestable without HTTP and unreachable for consumers/CLI.
// ORDER     1. authorize (policy check here too) 2. idempotency lookup 3. build aggregate invariants
//           4. ONE tx: save + outbox event 5. return; relay publishes afterwards.
// RULES     tenantId/actor from execution context only; DomainError for business rejections.
// TODO(you) inject the port(EXPERIMENTS_REPOSITORY), Clock, IdGenerator, UnitOfWork.

import { Inject, Injectable } from '@nestjs/common';

import { EXPERIMENTS_REPOSITORY, type ExperimentRepository } from '../ports/experiment.repository.js';

@Injectable()
export class CreateExperimentUseCase {
  constructor(@Inject(EXPERIMENTS_REPOSITORY) private readonly repo: ExperimentRepository) {}

  execute(command: unknown): Promise<unknown> {
    void command;
    void this.repo;
    return Promise.reject(new Error("TODO(you): implement CreateExperimentUseCase.execute"));
  }
}
