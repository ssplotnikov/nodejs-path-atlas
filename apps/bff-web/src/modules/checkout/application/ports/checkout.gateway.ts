// apps/bff-web/src/modules/checkout/application/ports/checkout.gateway.ts
//
// WHAT      CheckoutGateway port + token: ACL to the upstream service(s) this screen needs.
// WHY HERE  the use-case depends on an interface, not on HTTP; sibling slices never import the client.
// WHY NOT   importing the HTTP client directly: untestable without network, couples to upstream shape.
// RULES     return this slice OWN types, never raw upstream payloads.

export interface CheckoutGateway {
  fetch(id: string): Promise<unknown>;
}

export const CHECKOUT_GATEWAY = Symbol("CHECKOUT_GATEWAY");
