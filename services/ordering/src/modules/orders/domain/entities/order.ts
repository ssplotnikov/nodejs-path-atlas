// services/ordering/src/modules/orders/domain/entities/order.ts
//
// WHAT      Order aggregate root: identity, invariants, state machine. Owns the rules of orders.
// WHY HERE  domain/ has zero dependencies (no Nest, no ORM, no npm) so rules are testable with zero mocks
//           and survive every framework, DB or transport change.
// WHY NOT   rules in api/ or application/: then a consumer/CLI path can bypass them and tests need HTTP/DB.
// INVARIANTS (write as tests first, each bullets one test):
//   - id is not blank, tenantId is required (every aggregate is tenant-scoped)
//   - only listed state transitions are legal; illegal -> DomainError, not HttpException
//   - money/quantity as integer minor units (Money from @atlas/shared-kernel), never float
// FAILURE   two rules in one method, mutable public fields, anemic setters, Date.now() inline.
// TODO(you) implement Order.create + invariants; tests in test/unit; see docs/02-domain-blueprint.md.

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
