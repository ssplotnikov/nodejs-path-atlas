/**
 * Transport shape, NOT the domain input. Convert with an explicit mapper in the controller —
 * a DTO that doubles as a command is how controllers end up holding business rules.
 *
 * TODO(you, stage 3): turn this into a class with class-validator decorators and rehearse the
 * global ValidationPipe settings (whitelist, forbidNonWhitelisted, no implicit conversion).
 */
export interface CreateOrderRequestDto {
  /** Client-generated; the same key twice must not create two orders. */
  readonly idempotencyKey: string;
  readonly buyerId: string;
  readonly lines: ReadonlyArray<{ readonly sku: string; readonly quantity: number }>;
}
