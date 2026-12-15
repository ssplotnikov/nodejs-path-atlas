/**
 * Transport shape, NOT the domain input. Convert with an explicit mapper in the controller —
 * a DTO that doubles as a command is how controllers end up holding business rules.
 * TODO(you, step 9): class with class-validator decorators; ValidationPipe whitelist + forbidNonWhitelisted.
 * tenantId and actor are NEVER here: they come from the verified execution context.
 */
export interface CreateRetentionPolicyRequestDto {
  /** Client-generated; the same key twice must not create two aggregates. */
  readonly idempotencyKey: string;
}
