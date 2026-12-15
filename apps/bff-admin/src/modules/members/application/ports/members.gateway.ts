// apps/bff-admin/src/modules/members/application/ports/members.gateway.ts
//
// WHAT      MembersGateway port + token: ACL to the upstream service(s) this screen needs.
// WHY HERE  the use-case depends on an interface, not on HTTP; sibling slices never import the client.
// WHY NOT   importing the HTTP client directly: untestable without network, couples to upstream shape.
// RULES     return this slice OWN types, never raw upstream payloads.

export interface MembersGateway {
  fetch(id: string): Promise<unknown>;
}

export const MEMBERS_GATEWAY = Symbol("MEMBERS_GATEWAY");
