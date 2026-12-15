import { Injectable } from "@nestjs/common";

import type { SessionRepository } from "../../application/ports/session.repository.js";
import type { Session } from "../../domain/entities/session.js";

/**
 * Adapter. May import ORM/platform libs; may NOT make business decisions — if an if-statement
 * about a Session appears here, that rule belongs in domain/.
 * TODO(you): bind in sessions.module.ts: { provide: SESSIONS_REPOSITORY, useClass: PostgresSessionRepository }
 */
@Injectable()
export class PostgresSessionRepository implements SessionRepository {
  /** TODO(you): SELECT ... WHERE id = $1 AND tenant_id = current_setting(...) — tenant filter is NOT optional. */
  findById(id: string): Promise<Session | null> {
    void id;
    return Promise.reject(new Error("TODO(you): PostgresSessionRepository.findById"));
  }

  /** TODO(you): INSERT in the caller transaction; row <-> domain mapper tested both ways. */
  save(entity: Session): Promise<void> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresSessionRepository.save"));
  }

  /** TODO(you): optimistic lock — version mismatch returns 0 affected rows; use-case decides retry/conflict. */
  update(entity: Session): Promise<number> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresSessionRepository.update"));
  }
}
