// services/audit/src/modules/retention/infrastructure/persistence/postgres-retention-policy.repository.ts
//
// WHAT      Postgres adapter implementing RetentionPolicyRepository: SQL, row<->domain mapper, tenant filter.
// WHY HERE  infrastructure/ is the only layer allowed to touch ORM/DB/platform libs (docs/04 §3).
// WHY NOT   SQL in the use-case or entity: leaks storage into orchestration and domain, kills portability
//           and fake-port unit tests.
// FAILURE   missing tenant filter (silent cross-tenant leak), version mismatch ignored (lost update),
//           write outside the caller tx (partial write), N+1 on list queries.
// TODO(you) row mapper (both directions tested), tenant filter, optimistic version check, bind in module.

import { Injectable } from "@nestjs/common";

import type { RetentionPolicyRepository } from "../../application/ports/retention-policy.repository.js";
import type { RetentionPolicy } from "../../domain/entities/retention-policy.js";

/**
 * Adapter. May import ORM/platform libs; may NOT make business decisions — if an if-statement
 * about a RetentionPolicy appears here, that rule belongs in domain/.
 * TODO(you): bind in retention.module.ts: { provide: RETENTION_REPOSITORY, useClass: PostgresRetentionPolicyRepository }
 */
@Injectable()
export class PostgresRetentionPolicyRepository implements RetentionPolicyRepository {
  /** TODO(you): SELECT ... WHERE id = $1 AND tenant_id = current_setting(...) — tenant filter is NOT optional. */
  findById(id: string): Promise<RetentionPolicy | null> {
    void id;
    return Promise.reject(new Error("TODO(you): PostgresRetentionPolicyRepository.findById"));
  }

  /** TODO(you): INSERT in the caller transaction; row <-> domain mapper tested both ways. */
  save(entity: RetentionPolicy): Promise<void> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresRetentionPolicyRepository.save"));
  }

  /** TODO(you): optimistic lock — version mismatch returns 0 affected rows; use-case decides retry/conflict. */
  update(entity: RetentionPolicy): Promise<number> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresRetentionPolicyRepository.update"));
  }
}
