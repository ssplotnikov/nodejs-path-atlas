// Port (interface) owned by the APPLICATION layer of the orders capability.
// The domain and use-cases depend on this; Postgres/ORM lives in infrastructure/ and implements it.
// Nothing here may reference Prisma/TypeORM/Kysely types.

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
