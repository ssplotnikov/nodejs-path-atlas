// apps/bff-admin/src/modules/tenants/application/ports/tenants.gateway.ts
//
// WHAT      TenantsGateway port + token: ACL to the upstream service(s) this screen needs.
// WHY HERE  the use-case depends on an interface, not on HTTP; sibling slices never import the client.
// WHY NOT   importing the HTTP client directly: untestable without network, couples to upstream shape.
// RULES     return this slice OWN types, never raw upstream payloads.

export interface TenantsGateway {
  fetch(id: string): Promise<unknown>;
}

export const TENANTS_GATEWAY = Symbol("TENANTS_GATEWAY");
