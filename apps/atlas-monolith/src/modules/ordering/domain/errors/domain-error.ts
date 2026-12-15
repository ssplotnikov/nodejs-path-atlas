// apps/atlas-monolith/src/modules/ordering/domain/errors/domain-error.ts
//
// WHAT      DomainError: meaning-carrying error (code + message) with no transport knowledge.
// WHY HERE  domain/ must not know HTTP status codes; the edge maps code -> problem+json.
// WHY NOT   HttpException in domain: couples business rules to Nest/HTTP.

export class DomainError extends Error {
  constructor(
    readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = 'DomainError';
  }
}
