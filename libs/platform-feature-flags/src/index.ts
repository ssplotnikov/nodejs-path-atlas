// libs/platform-feature-flags/src/index.ts
//
// WHAT      Public surface: deterministic flag/experiment assignment.
// WHY HERE  one flag implementation for every service keeps rollout semantics identical.
// WHY NOT   per-service flag code: semantics drift between services.
// RULES     export interfaces/classes only; no imports from apps/ or services/; domain-free.

export { assignVariant, type AssignmentInput, type Variant } from './assignment.js';
