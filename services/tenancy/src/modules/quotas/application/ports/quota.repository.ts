// Port owned by THIS module. Other modules inject this token, never the adapter — that is what
// lets the storage decision change without a cross-module diff (docs/04 §3).
import type { Quota } from "../../domain/entities/quota.js";

export const QUOTAS_REPOSITORY = Symbol("QUOTAS_REPOSITORY");

export interface QuotaRepository {
  findById(id: string): Promise<Quota | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: Quota): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: Quota): Promise<number>;
}
