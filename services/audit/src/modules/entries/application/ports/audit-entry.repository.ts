// Port owned by THIS module. Other modules inject this token, never the adapter — that is what
// lets the storage decision change without a cross-module diff (docs/04 §3).
import type { AuditEntry } from "../../domain/entities/audit-entry.js";

export const ENTRIES_REPOSITORY = Symbol("ENTRIES_REPOSITORY");

export interface AuditEntryRepository {
  findById(id: string): Promise<AuditEntry | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: AuditEntry): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: AuditEntry): Promise<number>;
}
