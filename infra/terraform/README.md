# infra/terraform (stage 7)

Rules that keep IaC from becoming a second codebase nobody trusts:

- remote state + locking from day one; never commit tfstate
- one folder/workspace per environment; no applying prod from a laptop
- every resource tagged Environment + Owner (cost and incident attribution)
- changes go through the same PR review as app code; plans posted in the PR
- destructive changes need a written migration note

TODO(you): write the first real module (network), then prove plan is clean twice in a row.
