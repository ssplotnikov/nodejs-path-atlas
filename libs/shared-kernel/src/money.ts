// Money + Currency — integer minor units, never floats.
//
// Rules this type enforces:
//  - amounts are integers in the currency's minor unit (cents); 0.1 + 0.2 never happens here
//  - arithmetic across currencies throws instead of silently converting
//  - rounding policy: the domain never divides. Any split/scaling that cannot be represented
//    exactly must go through a named policy in the caller (largest-remainder), not through
//    Math.round floating-point noise.
//  - no I/O, no framework: a value object reused by every bounded context

/** Currencies the platform supports, with their minor-unit exponent. */
export const MINOR_UNITS = {
  USD: 2,
  EUR: 2,
  GBP: 2,
  JPY: 0,
} as const;

export type Currency = keyof typeof MINOR_UNITS;

/** Thrown when two Money values of different currencies meet in arithmetic. */
export class CurrencyMismatchError extends Error {
  readonly left: Currency;
  readonly right: Currency;

  constructor(left: Currency, right: Currency) {
    super(`Money currency mismatch: ${left} vs ${right} — convert explicitly`);
    this.name = 'CurrencyMismatchError';
    this.left = left;
    this.right = right;
  }
}

export class Money {
  readonly amountMinor: number;
  readonly currency: Currency;

  private constructor(amountMinor: number, currency: Currency) {
    this.amountMinor = amountMinor;
    this.currency = currency;
  }

  static of(amountMinor: number, currency: Currency): Money {
    if (!Number.isSafeInteger(amountMinor)) {
      throw new RangeError(`Money amount must be a safe integer in minor units, got: ${amountMinor}`);
    }
    if (!(currency in MINOR_UNITS)) {
      throw new RangeError(`Unsupported currency: ${String(currency)}`);
    }
    return new Money(amountMinor, currency);
  }

  /** Parses a decimal string ("12.34") into minor units. Exact: string math, no float. */
  static parse(decimal: string, currency: Currency): Money {
    const match = /^(-?)(\d+)(?:\.(\d+))?$/.exec(decimal);
    if (match === null) {
      throw new RangeError(`Money.parse: not a decimal amount: ${decimal}`);
    }
    const [, sign = '', whole = '0', fraction = ''] = match;
    const scale = MINOR_UNITS[currency];
    if (fraction.length > scale) {
      throw new RangeError(`Money.parse: ${decimal} has more than ${String(scale)} decimal places for ${currency}`);
    }
    const digits = `${whole}${fraction.padEnd(scale, '0')}`;
    const value = Number(digits) * (sign === '-' ? -1 : 1);
    return Money.of(value, currency);
  }

  static zero(currency: Currency): Money {
    return new Money(0, currency);
  }

  add(other: Money): Money {
    this.assertSameCurrency(other);
    return new Money(this.amountMinor + other.amountMinor, this.currency);
  }

  subtract(other: Money): Money {
    this.assertSameCurrency(other);
    return new Money(this.amountMinor - other.amountMinor, this.currency);
  }

  multiplyBy(factor: number): Money {
    if (!Number.isSafeInteger(factor)) {
      throw new RangeError(`Money.multiplyBy: factor must be an integer, got: ${factor}`);
    }
    return new Money(this.amountMinor * factor, this.currency);
  }

  isZero(): boolean {
    return this.amountMinor === 0;
  }

  isNegative(): boolean {
    return this.amountMinor < 0;
  }

  equals(other: Money): boolean {
    return this.currency === other.currency && this.amountMinor === other.amountMinor;
  }

  /** Renders the minor units as a decimal string, e.g. 1234 USD -> "12.34". */
  toString(): string {
    const scale = MINOR_UNITS[this.currency];
    if (scale === 0) {
      return `${String(this.amountMinor)} ${this.currency}`;
    }
    const sign = this.amountMinor < 0 ? '-' : '';
    const digits = String(Math.abs(this.amountMinor)).padStart(scale + 1, '0');
    const whole = digits.slice(0, -scale);
    const fraction = digits.slice(-scale);
    return `${sign}${whole}.${fraction} ${this.currency}`;
  }

  private assertSameCurrency(other: Money): void {
    if (this.currency !== other.currency) {
      throw new CurrencyMismatchError(this.currency, other.currency);
    }
  }
}
