// services/ordering/src/modules/returns/domain/errors/return-request.errors.ts
// WHAT      Domain errors for ReturnRequest (code + message, no transport knowledge).
// WHY HERE  domain/errors: the edge maps code -> problem+json; domain never knows HTTP statuses.
// WHY NOT   HttpException/strings in domain: couples rules to Nest/HTTP.
// RULES     stable CODE constants; messages describe the violation, not the fix; no secrets.
// TODO(you) list the errors ReturnRequest can produce and map them at the edge (step 9).

export class ReturnRequestError extends Error {
  constructor(readonly code: string, message: string) {
    super(message);
    this.name = "ReturnRequestError";
  }
}
