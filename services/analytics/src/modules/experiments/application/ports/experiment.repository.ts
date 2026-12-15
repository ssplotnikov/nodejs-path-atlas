// services/analytics/src/modules/experiments/application/ports/experiment.repository.ts
//
// WHAT      ExperimentRepository port + DI token: the only way experiments use-cases touch storage.
// WHY HERE  application/ports is public surface of the module: siblings inject the token, never the adapter.
// WHY NOT   use-cases importing the Postgres adapter directly: couples orchestration to a DB driver and
//           makes fake-port use-case tests impossible (docs/04 §3).
// RULES     - use-case owns the transaction; this port NEVER opens one
//           - tenant filter is enforced in the adapter, not by the caller
//           - returns domain objects/aggregates, never DB rows or ORM entities
// TODO(you) keep one method per use-case need; delete methods nobody calls.

import type { Experiment } from "../../domain/entities/experiment.js";

export const EXPERIMENTS_REPOSITORY = Symbol("EXPERIMENTS_REPOSITORY");

export interface ExperimentRepository {
  findById(id: string): Promise<Experiment | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: Experiment): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: Experiment): Promise<number>;
}
