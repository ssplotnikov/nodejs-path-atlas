// services/payments/src/modules/payments/domain/errors/payment.errors.ts
// WHAT      Domain errors for Payment (code + message, no transport knowledge).
// WHY HERE  domain/errors: the edge maps code -> problem+json; domain never knows HTTP statuses.
// WHY NOT   HttpException/strings in domain: couples rules to Nest/HTTP.
// RULES     stable CODE constants; messages describe the violation, not the fix; no secrets.
// TODO(you) list the errors Payment can produce and map them at the edge (step 9).

export class PaymentError extends Error {
  constructor(readonly code: string, message: string) {
    super(message);
    this.name = "PaymentError";
  }
}
