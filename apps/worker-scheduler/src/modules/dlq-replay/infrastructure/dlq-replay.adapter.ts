// apps/worker-scheduler/src/modules/dlq-replay/infrastructure/dlq-replay.adapter.ts
// WHAT      Adapter implementing the port of DlqReplay.
// WHY HERE  infrastructure/: the only layer that knows concrete tech (Redis, JWKS, DB, broker).
// WHY NOT   external clients inside middleware/use-case: untestable and couples policy to vendor APIs.
// RULES     one adapter per port; explicit timeout; errors mapped, never leaked as vendor errors.
// TODO(you) implement the port and bind it in the module.

import { Injectable } from '@nestjs/common';

@Injectable()
export class DlqReplayAdapter {
  apply(input: unknown): Promise<boolean> {
    void input;
    return Promise.reject(new Error("TODO(you): implement DlqReplayAdapter.apply"));
  }
}
