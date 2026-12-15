// services/notifications/src/modules/templates/application/use-cases/create-template.use-case.ts
//
// WHAT      CreateTemplateUseCase: create one Template aggregate.
// WHY HERE  application/: one public method, one transaction boundary, idempotency handled here.
// WHY NOT   logic in the controller: untestable without HTTP and unreachable for consumers/CLI.
// ORDER     1. authorize (policy check here too) 2. idempotency lookup 3. build aggregate invariants
//           4. ONE tx: save + outbox event 5. return; relay publishes afterwards.
// RULES     tenantId/actor from execution context only; DomainError for business rejections.
// TODO(you) inject the port(TEMPLATES_REPOSITORY), Clock, IdGenerator, UnitOfWork.

import { Inject, Injectable } from '@nestjs/common';

import { TEMPLATES_REPOSITORY, type TemplateRepository } from '../ports/template.repository.js';

@Injectable()
export class CreateTemplateUseCase {
  constructor(@Inject(TEMPLATES_REPOSITORY) private readonly repo: TemplateRepository) {}

  execute(command: unknown): Promise<unknown> {
    void command;
    void this.repo;
    return Promise.reject(new Error("TODO(you): implement CreateTemplateUseCase.execute"));
  }
}
