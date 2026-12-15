// libs/platform-feature-flags — public surface.
//
// Runtime flags and experiment assignment: per tenant, per percentage, deterministic hashing,
// kill-switch semantics.

export { assignVariant, type AssignmentInput, type Variant } from './assignment.js';
