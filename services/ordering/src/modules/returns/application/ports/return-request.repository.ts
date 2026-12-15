// Port owned by THIS module. Other modules inject this token, never the adapter — that is what
// lets the storage decision change without a cross-module diff (docs/04 §3).
import type { ReturnRequest } from "../../domain/entities/return-request.js";

export const RETURNS_REPOSITORY = Symbol("RETURNS_REPOSITORY");

export interface ReturnRequestRepository {
  findById(id: string): Promise<ReturnRequest | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: ReturnRequest): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: ReturnRequest): Promise<number>;
}
