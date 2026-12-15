// Port owned by THIS module. Other modules inject this token, never the adapter — that is what
// lets the storage decision change without a cross-module diff (docs/04 §3).
import type { Member } from "../../domain/entities/member.js";

export const MEMBERS_REPOSITORY = Symbol("MEMBERS_REPOSITORY");

export interface MemberRepository {
  findById(id: string): Promise<Member | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: Member): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: Member): Promise<number>;
}
