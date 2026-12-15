// apps/bff-web/src/modules/catalog/api/dto/catalog.response.ts
// WHAT      CatalogResponseDto: wire shape of the catalog screen response.
// WHY HERE  api/dto is the transport contract; names only fields the UI needs.
// WHY NOT   upstream service DTOs passed through: couples this screen to another service contract.
// RULES     DTO is not a command; never contains tenantId/actor.
// TODO(you) define fields from the screen contract.

export interface CatalogResponseDto {
  readonly todo: never;
}
