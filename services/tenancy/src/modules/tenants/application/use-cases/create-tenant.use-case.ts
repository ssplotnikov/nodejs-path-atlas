// services/tenancy/src/modules/tenants/application/use-cases/create-tenant.use-case.ts
//
// WHAT      CreateTenantUseCase: create one Tenant aggregate.
// WHY HERE  application/: one public method, one transaction boundary, idempotency handled here.
// WHY NOT   logic in the controller: untestable without HTTP and unreachable for consumers/CLI.
// ORDER     1. authorize (policy check here too) 2. idempotency lookup 3. build aggregate invariants
//           4. ONE tx: save + outbox event 5. return; relay publishes afterwards.
// RULES     tenantId/actor from execution context only; DomainError for business rejections.
// TODO(you) inject the port(TENANTS_REPOSITORY), Clock, IdGenerator, UnitOfWork.

import { Inject, Injectable } from '@nestjs/common';

import { TENANTS_REPOSITORY, type TenantRepository } from '../ports/tenant.repository.js';

@Injectable()
export class CreateTenantUseCase {
  constructor(@Inject(TENANTS_REPOSITORY) private readonly repo: TenantRepository) {}

  execute(command: unknown): Promise<unknown> {
    void command;
    void this.repo;
    return Promise.reject(new Error("TODO(you): implement CreateTenantUseCase.execute"));
  }
}
