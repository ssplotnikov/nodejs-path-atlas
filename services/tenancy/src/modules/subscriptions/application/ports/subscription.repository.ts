// Port owned by THIS module. Other modules inject this token, never the adapter — that is what
// lets the storage decision change without a cross-module diff (docs/04 §3).
import type { Subscription } from "../../domain/entities/subscription.js";

export const SUBSCRIPTIONS_REPOSITORY = Symbol("SUBSCRIPTIONS_REPOSITORY");

export interface SubscriptionRepository {
  findById(id: string): Promise<Subscription | null>;
  /** Must be called INSIDE the use-case transaction; never opens one itself (docs/04 §3). */
  save(entity: Subscription): Promise<void>;
  /** Optimistic concurrency: UPDATE ... WHERE id = ? AND version = ?, returns affected row count. */
  update(entity: Subscription): Promise<number>;
}
