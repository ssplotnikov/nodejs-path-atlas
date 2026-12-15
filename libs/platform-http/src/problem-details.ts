// RFC 9457 problem+json body shape shared by every HTTP edge.
//
// TODO(you):
//  - [ ] map DomainError -> 4xx status + stable code
//  - [ ] unknown errors -> 500 with no internal details in the body
//  - [ ] never include stack traces or secrets
//  - [ ] type = "https://atlas.local/problems/<CODE>"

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
