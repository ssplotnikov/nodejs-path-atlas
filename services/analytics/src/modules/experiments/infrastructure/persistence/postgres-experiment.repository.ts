import { Injectable } from "@nestjs/common";

import type { ExperimentRepository } from "../../application/ports/experiment.repository.js";
import type { Experiment } from "../../domain/entities/experiment.js";

/**
 * Adapter. May import ORM/platform libs; may NOT make business decisions — if an if-statement
 * about a Experiment appears here, that rule belongs in domain/.
 * TODO(you): bind in experiments.module.ts: { provide: EXPERIMENTS_REPOSITORY, useClass: PostgresExperimentRepository }
 */
@Injectable()
export class PostgresExperimentRepository implements ExperimentRepository {
  /** TODO(you): SELECT ... WHERE id = $1 AND tenant_id = current_setting(...) — tenant filter is NOT optional. */
  findById(id: string): Promise<Experiment | null> {
    void id;
    return Promise.reject(new Error("TODO(you): PostgresExperimentRepository.findById"));
  }

  /** TODO(you): INSERT in the caller transaction; row <-> domain mapper tested both ways. */
  save(entity: Experiment): Promise<void> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresExperimentRepository.save"));
  }

  /** TODO(you): optimistic lock — version mismatch returns 0 affected rows; use-case decides retry/conflict. */
  update(entity: Experiment): Promise<number> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresExperimentRepository.update"));
  }
}
