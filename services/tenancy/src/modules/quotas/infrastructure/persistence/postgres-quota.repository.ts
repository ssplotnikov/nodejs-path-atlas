import { Injectable } from "@nestjs/common";

import type { QuotaRepository } from "../../application/ports/quota.repository.js";
import type { Quota } from "../../domain/entities/quota.js";

/**
 * Adapter. May import ORM/platform libs; may NOT make business decisions — if an if-statement
 * about a Quota appears here, that rule belongs in domain/.
 * TODO(you): bind in quotas.module.ts: { provide: QUOTAS_REPOSITORY, useClass: PostgresQuotaRepository }
 */
@Injectable()
export class PostgresQuotaRepository implements QuotaRepository {
  /** TODO(you): SELECT ... WHERE id = $1 AND tenant_id = current_setting(...) — tenant filter is NOT optional. */
  findById(id: string): Promise<Quota | null> {
    void id;
    return Promise.reject(new Error("TODO(you): PostgresQuotaRepository.findById"));
  }

  /** TODO(you): INSERT in the caller transaction; row <-> domain mapper tested both ways. */
  save(entity: Quota): Promise<void> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresQuotaRepository.save"));
  }

  /** TODO(you): optimistic lock — version mismatch returns 0 affected rows; use-case decides retry/conflict. */
  update(entity: Quota): Promise<number> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresQuotaRepository.update"));
  }
}
