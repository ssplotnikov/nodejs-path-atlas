// apps/atlas-monolith/src/modules/ordering/domain/entities/order.ts
//
// WHAT      Order aggregate root: lines, total, status state machine (draft/placed/paid/cancelled).
// WHY HERE  domain/ has zero dependencies: invariants testable with zero mocks.
// WHY NOT   validation in the controller/DTO: consumers, CLI and event handlers would bypass it.
// RULES     prices snapshotted at placement; one currency; integer minor units; illegal transition = DomainError.
// TODO(you, stage 2) implement Order.place and its unit tests.

import { DomainError } from '../errors/domain-error.js';

export type OrderStatus = 'draft' | 'placed' | 'paid' | 'cancelled';

/**
 * One line of a placed order. Prices are SNAPSHOTS taken at placement time: a later catalog price
 * change must never rewrite an existing order.
 */
export interface OrderLine {
  readonly sku: string;
  readonly quantity: number;
  /** Integer minor units (cents). Never a float: 0.1 + 0.2 is a refund bug, not a rounding detail. */
  readonly unitPriceMinor: number;
  readonly currency: string;
}

const ALLOWED: Readonly<Record<OrderStatus, ReadonlyArray<OrderStatus>>> = {
  draft: ['placed', 'cancelled'],
  placed: ['paid', 'cancelled'],
  paid: [],
  cancelled: [],
};

export class Order {
  private constructor(
    readonly id: string,
    private status: OrderStatus,
    /** Optimistic concurrency token; infrastructure maps it to the row version column. */
    readonly version: number,
  ) {}

  /**
   * WRITE THIS YOURSELF (stage 2). Each bullet is one domain unit test, zero mocks:
   *  - at least one line; quantity > 0 and integer; unitPriceMinor >= 0 and integer
   *  - exactly one currency across all lines (mixed currency = reject, not "pick the first")
   *  - the id is not blank; the new order starts as 'draft' with version 0
   *  - total is derivable from lines and never negative
   */
  static place(input: { readonly id: string; readonly lines: ReadonlyArray<OrderLine> }): Order {
    void input;
    throw new DomainError('NOT_IMPLEMENTED', 'TODO(you): implement Order.place invariants');
  }

  /** Illegal transitions are a DomainError, not an HTTP 409 — the edge decides the status. */
  transition(next: OrderStatus): void {
    if (!ALLOWED[this.status].includes(next)) {
      throw new DomainError(
        'ILLEGAL_TRANSITION',
        `order ${this.id}: ${this.status} -> ${next} is not allowed`,
      );
    }
    this.status = next;
  }

  getStatus(): OrderStatus {
    return this.status;
  }

  /** WRITE THIS YOURSELF: sum(line.quantity * line.unitPriceMinor). Decide the rounding policy first. */
  get totalMinor(): number {
    throw new DomainError('NOT_IMPLEMENTED', 'TODO(you): derive totalMinor from lines');
  }
}
