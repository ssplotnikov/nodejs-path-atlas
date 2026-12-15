// apps/api-gateway/src/modules/rate-limit/application/ports/rate-limit.port.ts
//
// WHAT      RateLimitPort + token: what the rate-limit edge concern needs from infrastructure.
// WHY HERE  edge policy depends on an interface; adapters (JWKS store, Redis, routing table) live outside.
// RULES     no HTTP/Redis types in the port signature; one method per need.

export interface RateLimitPort {
  apply(input: unknown): Promise<boolean>;
}

export const RATE_LIMIT_PORT = Symbol("RATE_LIMIT_PORT");
