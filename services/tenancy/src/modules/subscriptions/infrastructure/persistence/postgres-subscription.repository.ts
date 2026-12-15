import { Injectable } from "@nestjs/common";

import type { SubscriptionRepository } from "../../application/ports/subscription.repository.js";
import type { Subscription } from "../../domain/entities/subscription.js";

/**
 * Adapter. May import ORM/platform libs; may NOT make business decisions — if an if-statement
 * about a Subscription appears here, that rule belongs in domain/.
 * TODO(you): bind in subscriptions.module.ts: { provide: SUBSCRIPTIONS_REPOSITORY, useClass: PostgresSubscriptionRepository }
 */
@Injectable()
export class PostgresSubscriptionRepository implements SubscriptionRepository {
  /** TODO(you): SELECT ... WHERE id = $1 AND tenant_id = current_setting(...) — tenant filter is NOT optional. */
  findById(id: string): Promise<Subscription | null> {
    void id;
    return Promise.reject(new Error("TODO(you): PostgresSubscriptionRepository.findById"));
  }

  /** TODO(you): INSERT in the caller transaction; row <-> domain mapper tested both ways. */
  save(entity: Subscription): Promise<void> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresSubscriptionRepository.save"));
  }

  /** TODO(you): optimistic lock — version mismatch returns 0 affected rows; use-case decides retry/conflict. */
  update(entity: Subscription): Promise<number> {
    void entity;
    return Promise.reject(new Error("TODO(you): PostgresSubscriptionRepository.update"));
  }
}
