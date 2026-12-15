// Port owned by THIS module. Other modules inject this token, never the adapter — that is what
// lets the storage decision change without a cross-module diff (docs/04 §3).
import type { Projection } from "../../domain/entities/projection.js";

export const PROJECTIONS_REPOSITORY = Symbol("PROJECTIONS_REPOSITORY");

export interface ProjectionRepository {
  findById(id: string): Promise<Projection | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: Projection): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: Projection): Promise<number>;
}
