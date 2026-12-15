// services/ordering/src/modules/orders/infrastructure/persistence/postgres-order.repository.ts
//
// WHAT      Postgres adapter implementing OrderRepository: SQL, row<->domain mapper, tenant filter.
// WHY HERE  infrastructure/ is the only layer allowed to touch ORM/DB/platform libs (docs/04 §3).
// WHY NOT   SQL in the use-case or entity: leaks storage into orchestration and domain, kills portability
//           and fake-port unit tests.
// FAILURE   missing tenant filter (silent cross-tenant leak), version mismatch ignored (lost update),
//           write outside the caller tx (partial write), N+1 on list queries.
// TODO(you) row mapper (both directions tested), tenant filter, optimistic version check, bind in module.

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
