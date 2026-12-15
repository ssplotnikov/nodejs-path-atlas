// Port owned by THIS module. Other modules inject this token, never the adapter — that is what
// lets the storage decision change without a cross-module diff (docs/04 §3).
import type { Refund } from "../../domain/entities/refund.js";

export const REFUNDS_REPOSITORY = Symbol("REFUNDS_REPOSITORY");

export interface RefundRepository {
  findById(id: string): Promise<Refund | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: Refund): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: Refund): Promise<number>;
}
