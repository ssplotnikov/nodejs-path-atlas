// apps/api-gateway/src/modules/tenancy/application/ports/tenancy.port.ts
//
// WHAT      TenancyPort + token: what the tenancy edge concern needs from infrastructure.
// WHY HERE  edge policy depends on an interface; adapters (JWKS store, Redis, routing table) live outside.
// RULES     no HTTP/Redis types in the port signature; one method per need.

export interface TenancyPort {
  apply(input: unknown): Promise<boolean>;
}

export const TENANCY_PORT = Symbol("TENANCY_PORT");
