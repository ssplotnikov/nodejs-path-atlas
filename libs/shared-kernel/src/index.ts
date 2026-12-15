// libs/shared-kernel — public surface.
//
// The few concepts every bounded context truly shares: Money, Currency, TenantId, MemberId,
// Result, Clock, IdGenerator, DomainError. Keep it under ~10 types or it becomes a shared
// *database* of models.
//
// Keep this file as the ONLY entry point. Rules:
//  - export interfaces/classes, never internal helpers
//  - no imports from apps/ or services/ (that would invert the dependency direction)
//  - no business concepts (Order, Invoice) — this is platform code

export { Money, CurrencyMismatchError, MINOR_UNITS, type Currency } from './money.js';
export { SystemClock, type Clock } from './clock.js';
export { SystemIdGenerator, type IdGenerator } from './id-generator.js';
