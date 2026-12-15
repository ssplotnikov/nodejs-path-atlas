// services/tenancy/src/modules/subscriptions/api/dto/create-subscription.request.ts
//
// WHAT      CreateSubscriptionRequestDto: the wire shape of POST /subscriptions.
// WHY HERE  api/dto is the transport contract other modules may legitimately import.
// WHY NOT   reuse the domain entity/command as the DTO: API shape becomes coupled to domain evolution
//           and clients could set fields they must never control (tenantId, actor).
// SECURITY  tenantId and actor come ONLY from the verified execution context (ALS), never the body.
// TODO(you, step 9) class-validator decorators + ValidationPipe (whitelist, forbidNonWhitelisted).

/**
 * Transport shape, NOT the domain input. Convert with an explicit mapper in the controller —
 * a DTO that doubles as a command is how controllers end up holding business rules.
 * TODO(you, step 9): class with class-validator decorators; ValidationPipe whitelist + forbidNonWhitelisted.
 * tenantId and actor are NEVER here: they come from the verified execution context.
 */
export interface CreateSubscriptionRequestDto {
  /** Client-generated; the same key twice must not create two aggregates. */
  readonly idempotencyKey: string;
}
