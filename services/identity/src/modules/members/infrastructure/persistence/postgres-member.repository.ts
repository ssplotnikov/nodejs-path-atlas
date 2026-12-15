import { Injectable } from "@nestjs/common";

import type { MemberRepository } from "../../application/ports/member.repository.js";
import type { Member } from "../../domain/entities/member.js";

/**
 * Adapter. May import ORM/platform libs; may NOT make business decisions — if an if-statement
 * about a Member appears here, that rule belongs in domain/.
 * TODO(you): bind in members.module.ts: { provide: MEMBERS_REPOSITORY, useClass: PostgresMemberRepository }
 */
@Injectable()
export class PostgresMemberRepository implements MemberRepository {
  /** TODO(you): SELECT ... WHERE id = $1 AND tenant_id = current_setting(...) — tenant filter is NOT optional. */
  findById(id: string): Promise<Member | null> {
    void id;
    return Promise.reject(new Error("TODO(you): PostgresMemberRepository.findById"));
  }

  /** TODO(you): INSERT in the caller transaction; row <-> domain mapper tested both ways. */
  save(entity: Member): Promise<void> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresMemberRepository.save"));
  }

  /** TODO(you): optimistic lock — version mismatch returns 0 affected rows; use-case decides retry/conflict. */
  update(entity: Member): Promise<number> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresMemberRepository.update"));
  }
}
