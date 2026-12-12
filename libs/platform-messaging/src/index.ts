// libs/platform-messaging — public surface.
//
// TODO(you, stage stage 4): Broker abstraction, event envelope, publisher (via outbox), consumer base with ack-after-work, dedupe, retry policy, DLQ.
//
// Keep this file as the ONLY entry point. Rules:
//  - export interfaces/classes, never internal helpers
//  - no imports from apps/ or services/ (that would invert the dependency direction)
//  - no business concepts (Order, Invoice) — this is platform code

export {};
