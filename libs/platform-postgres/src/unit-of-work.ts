// libs/platform-postgres/src/unit-of-work.ts
//
// WHAT      UnitOfWork port + Postgres implementation over a TxDriver.
// WHY HERE  transaction boundary is an application concern; the mechanism is infrastructure.
// WHY NOT   repositories opening their own transactions: partial writes across aggregates,
//           outbox written outside the state-change tx, nested BEGIN surprises.
// RULES     use-case calls withTransaction once; nested calls join the outer tx;
//           throw -> rollback + rethrow; no HTTP/broker call inside the tx.

export interface TxDriver<Tx> {
  begin(): Promise<Tx>;
  commit(tx: Tx): Promise<void>;
  rollback(tx: Tx): Promise<void>;
}

export interface UnitOfWork<Tx> {
  withTransaction<T>(fn: (tx: Tx) => Promise<T>): Promise<T>;
}

export class PostgresUnitOfWork<Tx> implements UnitOfWork<Tx> {
  constructor(private readonly driver: TxDriver<Tx>) {
    void this.driver;
  }

  withTransaction<T>(fn: (tx: Tx) => Promise<T>): Promise<T> {
    void fn;
    return Promise.reject(new Error('TODO(you): implement PostgresUnitOfWork.withTransaction'));
  }
}
