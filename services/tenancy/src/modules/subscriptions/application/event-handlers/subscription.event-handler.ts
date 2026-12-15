// services/tenancy/src/modules/subscriptions/application/event-handlers/subscription.event-handler.ts
// WHAT      Subscription event handler: react to an incoming event (idempotent consumer).
// WHY HERE  application/event-handlers: orchestration of reactions; never imports sibling internals.
// WHY NOT   in infrastructure/messaging: broker wiring is infra; what to do on the event is application.
// RULES     idempotent (record processed eventId with the side effect); ack after work; DLQ on poison.
// TODO(you) inject ports + idempotency store; write the duplicate-delivery test.

import { Injectable } from '@nestjs/common';

@Injectable()
export class SubscriptionCreatedHandler {
  handle(event: unknown): Promise<void> {
    void event;
    return Promise.reject(new Error("TODO(you): implement SubscriptionCreatedHandler.handle"));
  }
}
