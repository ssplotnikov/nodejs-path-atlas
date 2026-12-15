// services/audit/src/modules/retention/application/ports/retention-policy.repository.ts
//
// WHAT      RetentionPolicyRepository port + DI token: the only way retention use-cases touch storage.
// WHY HERE  application/ports is public surface of the module: siblings inject the token, never the adapter.
// WHY NOT   use-cases importing the Postgres adapter directly: couples orchestration to a DB driver and
//           makes fake-port use-case tests impossible (docs/04 §3).
// RULES     - use-case owns the transaction; this port NEVER opens one
//           - tenant filter is enforced in the adapter, not by the caller
//           - returns domain objects/aggregates, never DB rows or ORM entities
// TODO(you) keep one method per use-case need; delete methods nobody calls.

import type { RetentionPolicy } from "../../domain/entities/retention-policy.js";

export const RETENTION_REPOSITORY = Symbol("RETENTION_REPOSITORY");

export interface RetentionPolicyRepository {
  findById(id: string): Promise<RetentionPolicy | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: RetentionPolicy): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: RetentionPolicy): Promise<number>;
}
