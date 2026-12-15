// Deterministic experiment assignment: same subject -> same variant, no server state.
//
// TODO(you):
//  - [ ] deterministic hashing on (experimentKey, subjectId) -> bucket 0..9999
//  - [ ] percentage rollout: bucket < percentage*100
//  - [ ] kill-switch: a disabled flag always returns control/off
//  - [ ] reads cached with a bounded staleness window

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
