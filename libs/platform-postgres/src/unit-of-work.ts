// Unit of Work: the use-case owns exactly one transaction; repositories never open one.
//
// TODO(you):
//  - [ ] withTransaction begins a tx on the driver, passes the tx handle to fn
//  - [ ] nested withTransaction joins the outer tx (no second BEGIN)
//  - [ ] fn throws -> rollback and rethrow; success -> commit
//  - [ ] pool sizing from config, statement timeout, slow-query log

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
