// services/payments/src/modules/payments/application/ports/payment.repository.ts
//
// WHAT      PaymentRepository port + DI token: the only way payments use-cases touch storage.
// WHY HERE  application/ports is public surface of the module: siblings inject the token, never the adapter.
// WHY NOT   use-cases importing the Postgres adapter directly: couples orchestration to a DB driver and
//           makes fake-port use-case tests impossible (docs/04 §3).
// RULES     - use-case owns the transaction; this port NEVER opens one
//           - tenant filter is enforced in the adapter, not by the caller
//           - returns domain objects/aggregates, never DB rows or ORM entities
// TODO(you) keep one method per use-case need; delete methods nobody calls.

import type { Payment } from "../../domain/entities/payment.js";

export const PAYMENTS_REPOSITORY = Symbol("PAYMENTS_REPOSITORY");

export interface PaymentRepository {
  findById(id: string): Promise<Payment | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: Payment): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: Payment): Promise<number>;
}
