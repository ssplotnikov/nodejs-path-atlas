// services/identity/src/modules/sessions/application/use-cases/create-session.use-case.ts
//
// WHAT      CreateSessionUseCase: create one Session aggregate.
// WHY HERE  application/: one public method, one transaction boundary, idempotency handled here.
// WHY NOT   logic in the controller: untestable without HTTP and unreachable for consumers/CLI.
// ORDER     1. authorize (policy check here too) 2. idempotency lookup 3. build aggregate invariants
//           4. ONE tx: save + outbox event 5. return; relay publishes afterwards.
// RULES     tenantId/actor from execution context only; DomainError for business rejections.
// TODO(you) inject the port(SESSIONS_REPOSITORY), Clock, IdGenerator, UnitOfWork.

import { Inject, Injectable } from '@nestjs/common';

import { SESSIONS_REPOSITORY, type SessionRepository } from '../ports/session.repository.js';

@Injectable()
export class CreateSessionUseCase {
  constructor(@Inject(SESSIONS_REPOSITORY) private readonly repo: SessionRepository) {}

  execute(command: unknown): Promise<unknown> {
    void command;
    void this.repo;
    return Promise.reject(new Error("TODO(you): implement CreateSessionUseCase.execute"));
  }
}
