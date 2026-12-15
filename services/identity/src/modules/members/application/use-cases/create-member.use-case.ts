// services/identity/src/modules/members/application/use-cases/create-member.use-case.ts
//
// WHAT      CreateMemberUseCase: create one Member aggregate.
// WHY HERE  application/: one public method, one transaction boundary, idempotency handled here.
// WHY NOT   logic in the controller: untestable without HTTP and unreachable for consumers/CLI.
// ORDER     1. authorize (policy check here too) 2. idempotency lookup 3. build aggregate invariants
//           4. ONE tx: save + outbox event 5. return; relay publishes afterwards.
// RULES     tenantId/actor from execution context only; DomainError for business rejections.
// TODO(you) inject the port(MEMBERS_REPOSITORY), Clock, IdGenerator, UnitOfWork.

import { Inject, Injectable } from '@nestjs/common';

import { MEMBERS_REPOSITORY, type MemberRepository } from '../ports/member.repository.js';

@Injectable()
export class CreateMemberUseCase {
  constructor(@Inject(MEMBERS_REPOSITORY) private readonly repo: MemberRepository) {}

  execute(command: unknown): Promise<unknown> {
    void command;
    void this.repo;
    return Promise.reject(new Error("TODO(you): implement CreateMemberUseCase.execute"));
  }
}
