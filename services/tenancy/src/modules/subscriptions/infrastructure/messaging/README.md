# infrastructure/messaging

Events leaving and entering this module, with delivery guarantees you can explain.

**Belongs here**
- outbox writer, publisher, consumer registrations
- envelope mapping
- DLQ handling

**Does NOT belong here**
- publishing inside a DB transaction to the broker (write to the outbox instead)
- business logic in the consumer
- unbounded prefetch

**TODO(you)**
- [ ] publish via the outbox in the same transaction as the state change
- [ ] consumers are idempotent; record processed event ids
- [ ] write the lag alert threshold in the module README

**Enforced by:** no inline broker publish as a fallback when the relay is down — ever.

Part of `subscriptions` module. Read `../README.md` for the public surface before importing across modules.
