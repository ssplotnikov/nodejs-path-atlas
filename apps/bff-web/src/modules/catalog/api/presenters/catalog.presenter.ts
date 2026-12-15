// apps/bff-web/src/modules/catalog/api/presenters/catalog.presenter.ts
// WHAT      presentCatalog(): maps a use-case result to the response shape.
// WHY HERE  api/presenters: response shape is a transport decision, not a domain decision.
// WHY NOT   returning entities: leaks internal fields and couples clients to model changes.
// RULES     explicit field list; no business logic; never include secrets/internal ids.
// TODO(you) map the fields needed by the client.

export function presentCatalog(result: unknown): unknown {
  void result;
  throw new Error("TODO(you): implement presentCatalog");
}
