// services/identity/src/modules/sessions/application/ports/session.repository.ts
//
// WHAT      SessionRepository port + DI token: the only way sessions use-cases touch storage.
// WHY HERE  application/ports is public surface of the module: siblings inject the token, never the adapter.
// WHY NOT   use-cases importing the Postgres adapter directly: couples orchestration to a DB driver and
//           makes fake-port use-case tests impossible (docs/04 §3).
// RULES     - use-case owns the transaction; this port NEVER opens one
//           - tenant filter is enforced in the adapter, not by the caller
//           - returns domain objects/aggregates, never DB rows or ORM entities
// TODO(you) keep one method per use-case need; delete methods nobody calls.

import type { Session } from "../../domain/entities/session.js";

export const SESSIONS_REPOSITORY = Symbol("SESSIONS_REPOSITORY");

export interface SessionRepository {
  findById(id: string): Promise<Session | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: Session): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: Session): Promise<number>;
}
