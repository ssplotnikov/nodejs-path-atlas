import { describe, expect, it } from 'vitest';

import { CurrencyMismatchError, MINOR_UNITS, Money } from '../src/index.js';

// Rounding policy (also stated in money.ts): the domain never divides and never uses floats.
// Amounts live as integer minor units; any split that cannot be represented exactly must go
// through a named policy (largest-remainder) in the caller. multiplyBy only accepts integers,
// so 1.10 + 2.20 is 110 + 220 = 330 minor units, never 3.3000000000000003.
describe('Money', () => {
  it('adds without floating-point drift: 1.10 + 2.20 = 3.30', () => {
    const sum = Money.of(110, 'USD').add(Money.of(220, 'USD'));

    expect(sum.amountMinor).toBe(330);
    expect(sum.currency).toBe('USD');
    expect(sum.toString()).toBe('3.30 USD');
  });

  it('parses decimal strings exactly', () => {
    expect(Money.parse('1.10', 'USD').amountMinor).toBe(110);
    expect(Money.parse('2.2', 'USD').amountMinor).toBe(220);
    expect(Money.parse('-0.05', 'EUR').amountMinor).toBe(-5);
    expect(Money.parse('500', 'JPY').amountMinor).toBe(500);
  });

  it('rejects parse values with more precision than the currency allows', () => {
    expect(() => Money.parse('1.234', 'USD')).toThrow(RangeError);
    expect(() => Money.parse('1.5', 'JPY')).toThrow(RangeError);
    expect(() => Money.parse('abc', 'USD')).toThrow(RangeError);
  });

  it('rejects currency mismatch with a typed error', () => {
    const usd = Money.of(100, 'USD');
    const eur = Money.of(100, 'EUR');

    expect(() => usd.add(eur)).toThrow(CurrencyMismatchError);
    expect(() => usd.subtract(eur)).toThrow(CurrencyMismatchError);

    try {
      usd.add(eur);
      expect.unreachable('should have thrown');
    } catch (error) {
      expect(error).toBeInstanceOf(CurrencyMismatchError);
      expect((error as CurrencyMismatchError).left).toBe('USD');
      expect((error as CurrencyMismatchError).right).toBe('EUR');
    }
  });

  it('rejects non-integer, unsafe and unsupported inputs', () => {
    expect(() => Money.of(1.5, 'USD')).toThrow(RangeError);
    expect(() => Money.of(Number.NaN, 'USD')).toThrow(RangeError);
    expect(() => Money.of(Number.POSITIVE_INFINITY, 'USD')).toThrow(RangeError);
    expect(() => Money.of(Number.MAX_SAFE_INTEGER + 1, 'USD')).toThrow(RangeError);
    expect(() => Money.of(100, 'XXX' as never)).toThrow(RangeError);
  });

  it('subtracts and tracks zero / negative', () => {
    const result = Money.of(500, 'USD').subtract(Money.of(500, 'USD'));

    expect(result.amountMinor).toBe(0);
    expect(result.isZero()).toBe(true);
    expect(result.isNegative()).toBe(false);

    const negative = Money.of(100, 'USD').subtract(Money.of(250, 'USD'));
    expect(negative.amountMinor).toBe(-150);
    expect(negative.isNegative()).toBe(true);
    expect(negative.isZero()).toBe(false);
  });

  it('multiplies only by integers', () => {
    expect(Money.of(199, 'USD').multiplyBy(3).amountMinor).toBe(597);
    expect(Money.of(199, 'USD').multiplyBy(0).isZero()).toBe(true);
    expect(() => Money.of(199, 'USD').multiplyBy(1.5)).toThrow(RangeError);
  });

  it('compares by value, not identity', () => {
    expect(Money.of(110, 'USD').equals(Money.of(110, 'USD'))).toBe(true);
    expect(Money.of(110, 'USD').equals(Money.of(110, 'EUR'))).toBe(false);
    expect(Money.of(110, 'USD').equals(Money.of(111, 'USD'))).toBe(false);
  });

  it('renders per currency minor-unit scale', () => {
    expect(Money.of(0, 'USD').toString()).toBe('0.00 USD');
    expect(Money.of(-5, 'USD').toString()).toBe('-0.05 USD');
    expect(Money.of(1234, 'EUR').toString()).toBe('12.34 EUR');
    expect(Money.of(500, 'JPY').toString()).toBe('500 JPY');
    expect(MINOR_UNITS.JPY).toBe(0);
  });
});
