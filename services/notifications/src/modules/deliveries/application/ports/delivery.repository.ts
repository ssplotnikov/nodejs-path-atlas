// Port owned by THIS module. Other modules inject this token, never the adapter — that is what
// lets the storage decision change without a cross-module diff (docs/04 §3).
import type { Delivery } from "../../domain/entities/delivery.js";

export const DELIVERIES_REPOSITORY = Symbol("DELIVERIES_REPOSITORY");

export interface DeliveryRepository {
  findById(id: string): Promise<Delivery | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: Delivery): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: Delivery): Promise<number>;
}
