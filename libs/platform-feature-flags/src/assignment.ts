// libs/platform-feature-flags/src/assignment.ts
//
// WHAT      assignVariant(): deterministic experiment/rollout assignment.
// WHY HERE  platform-* is domain-free cross-cutting capability reused by every service.
// WHY NOT   random assignment per request: inconsistent UX and unreadable experiment results;
//           storing assignment server-side: extra state, extra outage mode.
// RULES     hash on (experimentKey, subjectId) only; kill-switch wins over percentage;
//           cached reads with a bounded staleness window.
// TODO(you) implement hashing + percentage buckets; add exposure events for experiments.

export type Variant = string;

export interface AssignmentInput {
  readonly experimentKey: string;
  readonly subjectId: string;
  readonly variants: ReadonlyArray<Variant>;
  readonly percentage: number;
}

export function assignVariant(input: AssignmentInput): Variant {
  void input;
  throw new Error('TODO(you): implement assignVariant');
}
