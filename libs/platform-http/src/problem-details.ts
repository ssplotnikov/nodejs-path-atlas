// libs/platform-http/src/problem-details.ts
//
// WHAT      problemDetails(): RFC 9457 problem+json body builder.
// WHY HERE  every HTTP edge (monolith, gateway, BFFs) must emit the same error shape.
// WHY NOT   ad-hoc { error: string } per controller: clients cannot switch on a stable code,
//           and stack traces/secret leakage becomes an each-controller decision.
// RULES     type = https://atlas.local/problems/<CODE>; unknown errors -> 500 with no internals;
//           traceId always present for correlation.
// TODO(you) implement; map DomainError at the edge filter (step 9), not inside domain.

export interface ProblemDetailsInput {
  readonly status: number;
  readonly code: string;
  readonly title: string;
  readonly traceId: string;
  readonly details?: ReadonlyArray<{ readonly field: string; readonly message: string }>;
}

export interface ProblemDetails {
  readonly type: string;
  readonly title: string;
  readonly status: number;
  readonly code: string;
  readonly traceId: string;
  readonly details?: ReadonlyArray<{ readonly field: string; readonly message: string }>;
}

export function problemDetails(input: ProblemDetailsInput): ProblemDetails {
  void input;
  throw new Error('TODO(you): implement problemDetails');
}
