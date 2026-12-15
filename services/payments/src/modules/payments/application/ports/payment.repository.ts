// Port owned by THIS module. Other modules inject this token, never the adapter — that is what
// lets the storage decision change without a cross-module diff (docs/04 §3).
import type { Payment } from "../../domain/entities/payment.js";

export const PAYMENTS_REPOSITORY = Symbol("PAYMENTS_REPOSITORY");

export interface PaymentRepository {
  findById(id: string): Promise<Payment | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: Payment): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: Payment): Promise<number>;
}
