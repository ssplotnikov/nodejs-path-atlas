// apps/api-gateway/src/modules/routing/application/ports/routing.port.ts
//
// WHAT      RoutingPort + token: what the routing edge concern needs from infrastructure.
// WHY HERE  edge policy depends on an interface; adapters (JWKS store, Redis, routing table) live outside.
// RULES     no HTTP/Redis types in the port signature; one method per need.

export interface RoutingPort {
  apply(input: unknown): Promise<boolean>;
}

export const ROUTING_PORT = Symbol("ROUTING_PORT");
