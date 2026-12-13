import { Injectable } from '@nestjs/common';

import type { OrderRepository } from '../../application/ports/order.repository.js';
import type { Order } from '../../domain/entities/order.js';

/**
 * Adapter. It may import the ORM and the platform libs; it may NOT make business decisions —
 * if you find yourself writing an `if` about an order here, that rule belongs in domain/.
 *
 * TODO(you): bind it in ordering.module.ts once it exists:
 *   { provide: ORDER_REPOSITORY, useClass: PostgresOrderRepository }
 */
@Injectable()
export class PostgresOrderRepository implements OrderRepository {
  /** TODO(you): SELECT ... WHERE id = $1 AND tenant_id = current_setting(...) — tenant filter is not optional. */
  findById(id: string): Promise<Order | null> {
    void id;
    throw new Error('TODO(you): PostgresOrderRepository.findById');
  }

  /** TODO(you): INSERT ... ON CONFLICT (tenant_id, idempotency_key) DO NOTHING — return whether it won. */
  save(order: Order): Promise<void> {
    void order;
    throw new Error('TODO(you): PostgresOrderRepository.save');
  }
}
