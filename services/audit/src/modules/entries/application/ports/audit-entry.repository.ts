// services/audit/src/modules/entries/application/ports/audit-entry.repository.ts
//
// WHAT      AuditEntryRepository port + DI token: the only way entries use-cases touch storage.
// WHY HERE  application/ports is public surface of the module: siblings inject the token, never the adapter.
// WHY NOT   use-cases importing the Postgres adapter directly: couples orchestration to a DB driver and
//           makes fake-port use-case tests impossible (docs/04 §3).
// RULES     - use-case owns the transaction; this port NEVER opens one
//           - tenant filter is enforced in the adapter, not by the caller
//           - returns domain objects/aggregates, never DB rows or ORM entities
// TODO(you) keep one method per use-case need; delete methods nobody calls.

import type { AuditEntry } from "../../domain/entities/audit-entry.js";

export const ENTRIES_REPOSITORY = Symbol("ENTRIES_REPOSITORY");

export interface AuditEntryRepository {
  findById(id: string): Promise<AuditEntry | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: AuditEntry): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: AuditEntry): Promise<number>;
}
