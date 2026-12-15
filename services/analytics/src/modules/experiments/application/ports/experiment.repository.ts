// Port owned by THIS module. Other modules inject this token, never the adapter — that is what
// lets the storage decision change without a cross-module diff (docs/04 §3).
import type { Experiment } from "../../domain/entities/experiment.js";

export const EXPERIMENTS_REPOSITORY = Symbol("EXPERIMENTS_REPOSITORY");

export interface ExperimentRepository {
  findById(id: string): Promise<Experiment | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: Experiment): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: Experiment): Promise<number>;
}
