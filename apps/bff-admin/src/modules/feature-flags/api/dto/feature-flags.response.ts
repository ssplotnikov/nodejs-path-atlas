// apps/bff-admin/src/modules/feature-flags/api/dto/feature-flags.response.ts
// WHAT      FeatureFlagsResponseDto: wire shape of the feature-flags screen response.
// WHY HERE  api/dto is the transport contract; names only fields the UI needs.
// WHY NOT   upstream service DTOs passed through: couples this screen to another service contract.
// RULES     DTO is not a command; never contains tenantId/actor.
// TODO(you) define fields from the screen contract.

export interface FeatureFlagsResponseDto {
  readonly todo: never;
}
