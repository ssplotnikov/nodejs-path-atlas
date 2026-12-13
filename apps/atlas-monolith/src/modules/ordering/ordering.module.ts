import { Module } from '@nestjs/common';

import { OrdersController } from './api/controllers/orders.controller.js';
import { PlaceOrderUseCase } from './application/use-cases/place-order.use-case.js';

/**
 * Capability: ordering (OrderingModule).
 *
 * One sentence, no "and" (docs/04 §2):
 *   "OrderingModule turns a buyer's cart intent into a committed order."
 *
 * PUBLIC SURFACE — everything a sibling module may touch:
 *   - this file            (typed providers and tokens only)
 *   - application/ports/*  (interfaces consumers may inject)
 *   - api/dto/*            (transport shapes other modules legitimately pass around)
 * Everything else is private, enforced by the arch check (tools-depcruise.mjs).
 *
 * Fill in this order, never all at once:
 *   domain/         entities + value objects + policies  -> unit tests, zero mocks
 *   application/    ports + one use-case                 -> tests with fake ports
 *   infrastructure/ adapter + mapper                     -> integration test (Testcontainers)
 *   api/            controller + DTO + presenter          -> e2e test (status, validation, authz)
 */
@Module({
  imports: [],
  controllers: [OrdersController],
  providers: [
    PlaceOrderUseCase,
    // TODO(you, stage 2): bind the adapter, and nothing else — ports are the only cross-module surface:
    // { provide: ORDER_REPOSITORY, useClass: PostgresOrderRepository },
  ],
  // Deliberately empty: payments/notifications consume OrderPlacedEvent, they do not call this
  // module. Export a provider here only when a synchronous call is genuinely the cheaper design.
  exports: [],
})
export class OrderingModule {}
