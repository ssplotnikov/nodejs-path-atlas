import { Injectable } from '@nestjs/common';

import type { OrderRepository } from '../../application/ports/order.repository.js';
import type { Order } from '../../domain/entities/order.js';

/**
 * Adapter. May import ORM/platform libs; may NOT make business decisions — if an if-statement
 * about an Order appears here, that rule belongs in domain/.
 * TODO(you): bind in orders.module.ts: { provide: ORDER_REPOSITORY, useClass: PostgresOrderRepository }
 */
@Injectable()
export class PostgresOrderRepository implements OrderRepository {
  /** TODO(you): SELECT ... WHERE id = $1 AND tenant_id = current_setting(...) — tenant filter is NOT optional. */
  findById(orderId: string): Promise<Order | null> {
    void orderId;
    return Promise.reject(new Error('TODO(you): PostgresOrderRepository.findById'));
  }

  /** TODO(you): INSERT in the caller transaction; outbox row written in the SAME tx. */
  insert(order: Order): Promise<void> {
    void order;
    return Promise.reject(new Error('TODO(you): PostgresOrderRepository.insert'));
  }

  /** TODO(you): optimistic lock — UPDATE ... WHERE id = ? AND version = ?, 0 rows => conflict error. */
  update(order: Order): Promise<void> {
    void order;
    return Promise.reject(new Error('TODO(you): PostgresOrderRepository.update'));
  }

  /** TODO(you): keyset pagination on (created_at, id); offset pagination is banned (docs/06). */
  listByTenant(params: { limit: number; cursor?: string }): Promise<{ items: Order[]; nextCursor?: string }> {
    void params;
    return Promise.reject(new Error('TODO(you): PostgresOrderRepository.listByTenant'));
  }
}
