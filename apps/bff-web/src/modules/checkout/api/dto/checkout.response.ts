// apps/bff-web/src/modules/checkout/api/dto/checkout.response.ts
// WHAT      CheckoutResponseDto: wire shape of the checkout screen response.
// WHY HERE  api/dto is the transport contract; names only fields the UI needs.
// WHY NOT   upstream service DTOs passed through: couples this screen to another service contract.
// RULES     DTO is not a command; never contains tenantId/actor.
// TODO(you) define fields from the screen contract.

export interface CheckoutResponseDto {
  readonly todo: never;
}
