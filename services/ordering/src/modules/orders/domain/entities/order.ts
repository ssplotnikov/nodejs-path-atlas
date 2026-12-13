// Domain entity: no Nest, no ORM, no HTTP, no npm imports. Pure business rules.
// The constructor must make invalid states unrepresentable.

import type { Money } from '@atlas/shared-kernel';

export type OrderStatus =
  | 'draft'
  | 'placed'
  | 'paid'
  | 'fulfilled'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'returned';

const ALLOWED: Readonly<Record<OrderStatus, ReadonlyArray<OrderStatus>>> = {
  draft: ['placed', 'cancelled'],
  placed: ['paid', 'cancelled'],
  paid: ['fulfilled', 'cancelled'],
  fulfilled: ['shipped'],
  shipped: ['delivered'],
  delivered: ['returned'],
  cancelled: [],
  returned: [],
};

export class Order {
  private constructor(
    readonly id: string,
    private status: OrderStatus,
    /** Optimistic concurrency token; infrastructure maps it to the row version column. */
    readonly version: number,
  ) {}

  /**
   * WRITE THIS YOURSELF (stage 2). Each bullet is one domain unit test:
   *  - place(...) validates: at least one line, quantity > 0, totals > 0, single currency
   *  - transition(next) throws a DomainError when ALLOWED[status] does not contain next
   *  - cancel(reason) is allowed only from placed | paid
   *  - total is derivable from lines and never negative
   *  - money is integer minor units; no rounding inside the entity without a stated policy
   */
  static place(input: unknown): Order {
    void input;
    throw new Error('TODO(you, stage 2): implement Order.place with invariants + tests');
  }

  transition(next: OrderStatus): void {
    if (!ALLOWED[this.status].includes(next)) {
      // TODO(you): throw a DomainError type; map it to problem+json at the edge only
      throw new Error(
        'TODO(you, stage 2): illegal transition ' + this.status + ' -> ' + next,
      );
    }
    this.status = next;
  }

  getStatus(): OrderStatus {
    return this.status;
  }

  get total(): Money {
    throw new Error('TODO(you, stage 2): derive total from lines');
  }
}
