// services/audit/src/modules/retention/domain/entities/retention-policy.ts
//
// WHAT      RetentionPolicy aggregate root: identity, invariants, state machine. Owns the rules of retention.
// WHY HERE  domain/ has zero dependencies (no Nest, no ORM, no npm) so rules are testable with zero mocks
//           and survive every framework, DB or transport change.
// WHY NOT   rules in api/ or application/: then a consumer/CLI path can bypass them and tests need HTTP/DB.
// INVARIANTS (write as tests first, each bullets one test):
//   - id is not blank, tenantId is required (every aggregate is tenant-scoped)
//   - only listed state transitions are legal; illegal -> DomainError, not HttpException
//   - money/quantity as integer minor units (Money from @atlas/shared-kernel), never float
// FAILURE   two rules in one method, mutable public fields, anemic setters, Date.now() inline.
// TODO(you) implement RetentionPolicy.create + invariants; tests in test/unit; see docs/02-domain-blueprint.md.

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
