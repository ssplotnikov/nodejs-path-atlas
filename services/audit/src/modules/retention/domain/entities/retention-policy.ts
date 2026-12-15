// Domain entity: no Nest, no ORM, no HTTP, no npm imports. Pure business rules.
// The constructor must make invalid states unrepresentable; the state machine is the test suite.
// TODO(you): write invariants for RetentionPolicy as tests first (zero mocks):
//  - identity: id not blank; tenantId required (every aggregate is tenant-scoped)
//  - state machine: list legal transitions; illegal transition = DomainError
//  - money/quantity: Money from @atlas/shared-kernel (integer minor units, never float)
//  - totals/derived values never negative and derivable from fields
// Read ../README.md and docs/02-domain-blueprint.md before writing a single line.

export class RetentionPolicy {
  private constructor(
    readonly id: string,
    readonly tenantId: string,
    readonly version: number,
  ) {
    void id;
    void tenantId;
    void version;
  }

  static create(input: { readonly id: string; readonly tenantId: string }): RetentionPolicy {
    void input;
    throw new Error("TODO(you): implement RetentionPolicy.create invariants");
  }
}
