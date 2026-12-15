// apps/api-gateway/src/modules/authn/application/ports/authn.port.ts
//
// WHAT      AuthnPort + token: what the authn edge concern needs from infrastructure.
// WHY HERE  edge policy depends on an interface; adapters (JWKS store, Redis, routing table) live outside.
// RULES     no HTTP/Redis types in the port signature; one method per need.

export interface AuthnPort {
  apply(input: unknown): Promise<boolean>;
}

export const AUTHN_PORT = Symbol("AUTHN_PORT");
