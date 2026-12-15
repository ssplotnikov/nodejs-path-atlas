// libs/platform-postgres/src/index.ts
//
// WHAT      Public surface: UnitOfWork port + Postgres implementation.
// WHY HERE  transaction boundary is a platform concern reused by all services.
// WHY NOT   each service inventing its own tx helper.
// RULES     export interfaces/classes only; no imports from apps/ or services/; domain-free.

export { PostgresUnitOfWork, type TxDriver, type UnitOfWork } from './unit-of-work.js';
