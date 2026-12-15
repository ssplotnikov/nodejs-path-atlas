import { Injectable } from "@nestjs/common";

import type { TenantRepository } from "../../application/ports/tenant.repository.js";
import type { Tenant } from "../../domain/entities/tenant.js";

/**
 * Adapter. May import ORM/platform libs; may NOT make business decisions — if an if-statement
 * about a Tenant appears here, that rule belongs in domain/.
 * TODO(you): bind in tenants.module.ts: { provide: TENANTS_REPOSITORY, useClass: PostgresTenantRepository }
 */
@Injectable()
export class PostgresTenantRepository implements TenantRepository {
  /** TODO(you): SELECT ... WHERE id = $1 AND tenant_id = current_setting(...) — tenant filter is NOT optional. */
  findById(id: string): Promise<Tenant | null> {
    void id;
    return Promise.reject(new Error("TODO(you): PostgresTenantRepository.findById"));
  }

  /** TODO(you): INSERT in the caller transaction; row <-> domain mapper tested both ways. */
  save(entity: Tenant): Promise<void> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresTenantRepository.save"));
  }

  /** TODO(you): optimistic lock — version mismatch returns 0 affected rows; use-case decides retry/conflict. */
  update(entity: Tenant): Promise<number> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresTenantRepository.update"));
  }
}
