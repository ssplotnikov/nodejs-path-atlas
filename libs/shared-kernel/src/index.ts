// libs/shared-kernel/src/index.ts
//
// WHAT      Public surface of the shared kernel: Money, Currency, Clock, IdGenerator.
// WHY HERE  a tiny set of concepts every bounded context truly shares (keep < ~10 types).
// WHY NOT   a shared "models" package: shared mutable models are coupling between contexts.

export { Money, CurrencyMismatchError, MINOR_UNITS, type Currency } from './money.js';
export { SystemClock, type Clock } from './clock.js';
export { SystemIdGenerator, type IdGenerator } from './id-generator.js';
