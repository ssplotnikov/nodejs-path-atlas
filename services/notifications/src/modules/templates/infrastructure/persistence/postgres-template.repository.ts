import { Injectable } from "@nestjs/common";

import type { TemplateRepository } from "../../application/ports/template.repository.js";
import type { Template } from "../../domain/entities/template.js";

/**
 * Adapter. May import ORM/platform libs; may NOT make business decisions — if an if-statement
 * about a Template appears here, that rule belongs in domain/.
 * TODO(you): bind in templates.module.ts: { provide: TEMPLATES_REPOSITORY, useClass: PostgresTemplateRepository }
 */
@Injectable()
export class PostgresTemplateRepository implements TemplateRepository {
  /** TODO(you): SELECT ... WHERE id = $1 AND tenant_id = current_setting(...) — tenant filter is NOT optional. */
  findById(id: string): Promise<Template | null> {
    void id;
    return Promise.reject(new Error("TODO(you): PostgresTemplateRepository.findById"));
  }

  /** TODO(you): INSERT in the caller transaction; row <-> domain mapper tested both ways. */
  save(entity: Template): Promise<void> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresTemplateRepository.save"));
  }

  /** TODO(you): optimistic lock — version mismatch returns 0 affected rows; use-case decides retry/conflict. */
  update(entity: Template): Promise<number> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresTemplateRepository.update"));
  }
}
