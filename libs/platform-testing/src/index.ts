// libs/platform-testing — public surface.
//
// Test kit: builders/factories, fake clock, fake ids, Testcontainers helpers, HTTP fixture server.
//
// Keep this file as the ONLY entry point. Rules:
//  - export interfaces/classes, never internal helpers
//  - no imports from apps/ or services/ (that would invert the dependency direction)
//  - no business concepts (Order, Invoice) — this is platform code

export { FakeClock } from './fake-clock.js';
export { FakeIdGenerator } from './fake-id-generator.js';
