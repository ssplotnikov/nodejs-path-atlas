// services/ordering/src/modules/carts/application/ports/cart.repository.ts
//
// WHAT      CartRepository port + DI token: the only way carts use-cases touch storage.
// WHY HERE  application/ports is public surface of the module: siblings inject the token, never the adapter.
// WHY NOT   use-cases importing the Postgres adapter directly: couples orchestration to a DB driver and
//           makes fake-port use-case tests impossible (docs/04 §3).
// RULES     - use-case owns the transaction; this port NEVER opens one
//           - tenant filter is enforced in the adapter, not by the caller
//           - returns domain objects/aggregates, never DB rows or ORM entities
// TODO(you) keep one method per use-case need; delete methods nobody calls.

import type { Cart } from "../../domain/entities/cart.js";

export const CARTS_REPOSITORY = Symbol("CARTS_REPOSITORY");

export interface CartRepository {
  findById(id: string): Promise<Cart | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: Cart): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: Cart): Promise<number>;
}
