// Port owned by THIS module. Other modules inject this token, never the adapter — that is what
// lets the storage decision change without a cross-module diff (docs/04 §3).
import type { Template } from "../../domain/entities/template.js";

export const TEMPLATES_REPOSITORY = Symbol("TEMPLATES_REPOSITORY");

export interface TemplateRepository {
  findById(id: string): Promise<Template | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: Template): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: Template): Promise<number>;
}
