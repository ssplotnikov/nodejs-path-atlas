// services/analytics/src/modules/experiments/application/event-handlers/experiment.event-handler.ts
// WHAT      Experiment event handler: react to an incoming event (idempotent consumer).
// WHY HERE  application/event-handlers: orchestration of reactions; never imports sibling internals.
// WHY NOT   in infrastructure/messaging: broker wiring is infra; what to do on the event is application.
// RULES     idempotent (record processed eventId with the side effect); ack after work; DLQ on poison.
// TODO(you) inject ports + idempotency store; write the duplicate-delivery test.

import { Injectable } from '@nestjs/common';

@Injectable()
export class ExperimentCreatedHandler {
  handle(event: unknown): Promise<void> {
    void event;
    return Promise.reject(new Error("TODO(you): implement ExperimentCreatedHandler.handle"));
  }
}
