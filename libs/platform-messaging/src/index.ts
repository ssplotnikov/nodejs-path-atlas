// libs/platform-messaging — public surface.
//
// Broker abstraction, event envelope, publisher (via outbox), consumer base with ack-after-work,
// dedupe, retry policy, DLQ.

export { createEnvelope, type CreateEnvelopeInput } from './envelope.js';
