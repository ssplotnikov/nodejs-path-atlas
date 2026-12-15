// Port owned by THIS module. Other modules inject this token, never the adapter — that is what
// lets the storage decision change without a cross-module diff (docs/04 §3).
import type { Product } from "../../domain/entities/product.js";

export const PRODUCTS_REPOSITORY = Symbol("PRODUCTS_REPOSITORY");

export interface ProductRepository {
  findById(id: string): Promise<Product | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: Product): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: Product): Promise<number>;
}
