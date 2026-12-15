// services/ordering/src/modules/orders/application/ports/order.repository.ts
//
// WHAT      OrderRepository port + DI token: the only way orders use-cases touch storage.
// WHY HERE  application/ports is public surface of the module: siblings inject the token, never the adapter.
// WHY NOT   use-cases importing the Postgres adapter directly: couples orchestration to a DB driver and
//           makes fake-port use-case tests impossible (docs/04 §3).
// RULES     - use-case owns the transaction; this port NEVER opens one
//           - tenant filter is enforced in the adapter, not by the caller
//           - returns domain objects/aggregates, never DB rows or ORM entities
// TODO(you) keep one method per use-case need; delete methods nobody calls.

import type { Order } from '../../domain/entities/order.js';

export const ORDER_REPOSITORY = Symbol('ORDER_REPOSITORY');

export interface OrderRepository {
  /** Returns null when not found OR not visible to the current tenant (never leak existence). */
  findById(orderId: string): Promise<Order | null>;

  /**
   * Persist a new order and enqueue its domain events in the SAME transaction (outbox).
   * TODO(you): decide whether the outbox write belongs to the repository or the unit-of-work.
   *   Rule of thumb: the use-case owns the transaction boundary, the repository owns the statement.
   */
  insert(order: Order): Promise<void>;

  /**
   * Optimistic-concurrency update: must fail with a conflict error when the stored version
   * differs from the version the aggregate was loaded with.
   */
  update(order: Order): Promise<void>;

  /** Keyset pagination only — offset pagination is banned (docs/06, F-class). */
  listByTenant(params: {
    limit: number;
    cursor?: string;
  }): Promise<{ items: Order[]; nextCursor?: string }>;
}
