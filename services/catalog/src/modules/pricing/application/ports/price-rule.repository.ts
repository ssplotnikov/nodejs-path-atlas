// Port owned by THIS module. Other modules inject this token, never the adapter — that is what
// lets the storage decision change without a cross-module diff (docs/04 §3).
import type { PriceRule } from "../../domain/entities/price-rule.js";

export const PRICING_REPOSITORY = Symbol("PRICING_REPOSITORY");

export interface PriceRuleRepository {
  findById(id: string): Promise<PriceRule | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: PriceRule): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: PriceRule): Promise<number>;
}
