import { Inject, Injectable } from '@nestjs/common';
import { ORDER_REPOSITORY, type OrderRepository } from '../ports/order.repository.js';

export interface PlaceOrderCommand {
  readonly idempotencyKey: string;
  readonly buyerId: string;
  readonly lines: ReadonlyArray<{ sku: string; quantity: number }>;
  // tenantId and actor are NOT here on purpose: they come only from the verified execution context.
}

export interface PlaceOrderResult {
  readonly orderId: string;
  readonly status: string;
  readonly replayed: boolean;
}

@Injectable()
export class PlaceOrderUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY) private readonly orders: OrderRepository,
    // TODO(you): Clock, IdGenerator, UnitOfWork, CatalogPort, OutboxPort, IdempotencyPort
  ) {}

  /**
   * WRITE THIS YOURSELF. The order of operations matters more than the code:
   *  1. authorize: policy check inside the use-case (guards are bypassed by consumers/CLI)
   *  2. idempotency: look up (tenantId, idempotencyKey); on hit return the stored result, replayed=true
   *  3. quota/limits check via tenancy port (cached) — reject with a domain error, not an HTTP error
   *  4. build the aggregate: snapshot prices, validate lines, compute totals (Money, never float)
   *  5. ONE transaction: insert order + insert outbox event (no broker call inside the tx)
   *  6. commit and return; the relay publishes afterwards
   *
   * Failure modes you must decide explicitly (write the answers in the module README):
   *  - duplicate submit in flight: unique key wins, the loser returns in-progress or the stored
   *    result — pick one, test it, document it
   *  - price changed between snapshot and commit: keep the snapshot, or re-validate and fail
   *  - outbox relay down: writes still succeed, lag alert fires (never publish inline as a fallback)
   */
  async execute(command: PlaceOrderCommand): Promise<PlaceOrderResult> {
    void this.orders;
    void command;
    throw new Error('TODO(you, stage 1): implement PlaceOrderUseCase.execute');
  }
}
