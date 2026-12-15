// apps/bff-admin/src/modules/feature-flags/application/ports/feature-flags.gateway.ts
//
// WHAT      FeatureFlagsGateway port + token: ACL to the upstream service(s) this screen needs.
// WHY HERE  the use-case depends on an interface, not on HTTP; sibling slices never import the client.
// WHY NOT   importing the HTTP client directly: untestable without network, couples to upstream shape.
// RULES     return this slice OWN types, never raw upstream payloads.

export interface FeatureFlagsGateway {
  fetch(id: string): Promise<unknown>;
}

export const FEATURE_FLAGS_GATEWAY = Symbol("FEATURE_FLAGS_GATEWAY");
