// Port owned by THIS module. Other modules inject this token, never the adapter — that is what
// lets the storage decision change without a cross-module diff (docs/04 §3).
import type { Session } from "../../domain/entities/session.js";

export const SESSIONS_REPOSITORY = Symbol("SESSIONS_REPOSITORY");

export interface SessionRepository {
  findById(id: string): Promise<Session | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: Session): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: Session): Promise<number>;
}
