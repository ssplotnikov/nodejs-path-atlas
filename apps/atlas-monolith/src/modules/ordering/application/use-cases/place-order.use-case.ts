// apps/atlas-monolith/src/modules/ordering/application/use-cases/place-order.use-case.ts
//
// WHAT      PlaceOrderUseCase: authorize -> idempotency -> quota -> build aggregate -> ONE tx (order + outbox).
// WHY HERE  orchestration belongs in application/: one public method, one transaction boundary.
// WHY NOT   logic in controller: cannot be reused by consumers/CLI and untestable without HTTP;
//           broker publish inside tx: dual-write failure (use outbox).
// RULES     tenant/actor from execution context only; DomainError for business rejections.

import { Inject, Injectable } from '@nestjs/common';

import { ORDER_REPOSITORY, type OrderRepository } from '../ports/order.repository.js';

export interface PlaceOrderCommand {
  readonly idempotencyKey: string;
  readonly buyerId: string;
  readonly lines: ReadonlyArray<{ readonly sku: string; readonly quantity: number }>;
  // tenantId and actor are NOT here on purpose: they come only from the verified execution
  // context (AsyncLocalStorage), never from the request body (docs/04 §4).
}

export interface PlaceOrderResult {
  readonly orderId: string;
  readonly status: string;
  readonly replayed: boolean;
}

@Injectable()
export class PlaceOrderUseCase {
  constructor(@Inject(ORDER_REPOSITORY) private readonly orders: OrderRepository) {
    // TODO(you): Clock, IdGenerator, UnitOfWork, CatalogPort, OutboxPort, IdempotencyPort
  }

  /**
   * WRITE THIS YOURSELF. The ORDER of operations matters more than the code:
   *  1. authorize: policy check here too (guards are bypassed by consumers and the CLI)
   *  2. idempotency: look up (tenantId, idempotencyKey); on hit return the stored result, replayed=true
   *  3. quota/limits via the tenancy port (cached) — reject with a DomainError, not an HttpException
   *  4. build the aggregate: snapshot prices from the catalog port, validate invariants (Money, never float)
   *  5. ONE transaction: save the order + write the outbox event (no broker call inside the tx)
   *  6. return; the relay publishes afterwards, lag is an alert not a fallback
   *
   * Failure modes to decide explicitly, then test, then write down in the module README:
   *  - duplicate submit in flight: unique key wins; the loser returns in-progress or the stored result
   *  - price changed between snapshot and commit: keep the snapshot, or re-validate and fail
   *  - outbox relay down: writes still succeed; never publish inline as a "temporary" fallback
   */
  execute(command: PlaceOrderCommand): Promise<PlaceOrderResult> {
    void this.orders;
    void command;
    throw new Error('TODO(you, stage 1): implement PlaceOrderUseCase.execute');
  }
}
