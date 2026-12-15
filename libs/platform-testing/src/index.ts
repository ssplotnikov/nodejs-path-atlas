// libs/platform-testing/src/index.ts
//
// WHAT      Public surface of the test kit: FakeClock, FakeIdGenerator (builders/containers to come).
// WHY HERE  shared test doubles must be identical across all packages.
// WHY NOT   copy-pasted fakes per package: they drift and hide contract breaks.

export { FakeClock } from './fake-clock.js';
export { FakeIdGenerator } from './fake-id-generator.js';
