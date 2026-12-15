import { describe, expect, it } from 'vitest';

import { PostgresUnitOfWork, type TxDriver } from '../src/index.js';

function fakeDriver() {
  const calls: string[] = [];
  const driver: TxDriver<string> = {
    begin: () => {
      calls.push('begin');
      return Promise.resolve('tx-1');
    },
    commit: () => {
      calls.push('commit');
      return Promise.resolve();
    },
    rollback: () => {
      calls.push('rollback');
      return Promise.resolve();
    },
  };
  return { driver, calls };
}

describe('PostgresUnitOfWork', () => {
  it('commits once on success', async () => {
    const { driver, calls } = fakeDriver();
    const uow = new PostgresUnitOfWork(driver);

    const result = await uow.withTransaction((tx) => Promise.resolve('ok:' + tx));

    expect(result).toBe('ok:tx-1');
    expect(calls).toEqual(['begin', 'commit']);
  });

  it('rolls back and rethrows when the callback throws', async () => {
    const { driver, calls } = fakeDriver();
    const uow = new PostgresUnitOfWork(driver);

    await expect(uow.withTransaction(() => Promise.reject(new Error('boom')))).rejects.toThrow('boom');
    expect(calls).toEqual(['begin', 'rollback']);
  });

  it('nested call joins the outer transaction (no second begin/commit)', async () => {
    const { driver, calls } = fakeDriver();
    const uow = new PostgresUnitOfWork(driver);

    const result = await uow.withTransaction(async (tx) => {
      const inner = await uow.withTransaction((innerTx) => Promise.resolve(innerTx));
      return tx + '|' + inner;
    });

    expect(result).toBe('tx-1|tx-1');
    expect(calls).toEqual(['begin', 'commit']);
  });
});
