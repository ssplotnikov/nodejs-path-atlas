// services/audit/src/modules/retention/infrastructure/messaging/retention-policy.messaging.ts
// WHAT      Outbox writer / publisher / consumer registration for RetentionPolicy.
// WHY HERE  infrastructure/messaging: broker + outbox table details stay in infrastructure.
// WHY NOT   publishing to the broker inside the DB tx: dual-write failure; write to outbox instead.
// RULES     outbox row written in the SAME tx as the state change; relay publishes later; alert on lag.
// TODO(you) implement outbox writer participating in the caller tx (step 31).

import { Injectable } from '@nestjs/common';

@Injectable()
export class RetentionPolicyOutboxWriter {
  write(event: unknown): Promise<void> {
    void event;
    return Promise.reject(new Error("TODO(you): implement RetentionPolicyOutboxWriter.write"));
  }
}
