// Port owned by THIS module. Other modules inject this token, never the adapter — that is what
// lets the storage decision change without a cross-module diff (docs/04 §3).
import type { Cart } from "../../domain/entities/cart.js";

export const CARTS_REPOSITORY = Symbol("CARTS_REPOSITORY");

export interface CartRepository {
  findById(id: string): Promise<Cart | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: Cart): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: Cart): Promise<number>;
}
