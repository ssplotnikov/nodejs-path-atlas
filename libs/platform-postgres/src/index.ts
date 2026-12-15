// libs/platform-postgres — public surface.
//
// Connection/pool, Unit of Work / transaction manager, outbox table adapter, migration runner glue.

export { PostgresUnitOfWork, type TxDriver, type UnitOfWork } from './unit-of-work.js';
