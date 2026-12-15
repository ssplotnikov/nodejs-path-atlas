// services/tenancy/src/modules/subscriptions/infrastructure/clients/subscription.client.ts
// WHAT      Outbound client for Subscription (ACL to another module/service or third party).
// WHY HERE  infrastructure/clients is the only place that knows remote URLs, timeouts, retries, payloads.
// WHY NOT   HTTP calls in use-cases: couples orchestration to transport, untestable without network.
// RULES     explicit timeout, bounded retry with jitter, trace propagation, map remote errors.
// TODO(you) implement behind the port; add a timeout test.

import { Injectable } from '@nestjs/common';

@Injectable()
export class SubscriptionClient {
  request(input: unknown): Promise<unknown> {
    void input;
    return Promise.reject(new Error("TODO(you): implement SubscriptionClient.request"));
  }
}
