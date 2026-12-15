# feature-flags — BFF slice (internal ops composition; every action audited)

**WHAT**  One screen/slice of apps/bff-admin.
**WHY HERE**  A BFF owns no data and no rules: each slice composes service calls into one screen response.
**WHY NOT a domain module**  no domain/ and no persistence/: this app must never own state.

**Public surface**  feature-flags.module.ts only.

**TODO(you)**
- [ ] write the screen contract first (fields the UI needs)
- [ ] decide which upstream calls are needed and how partial failure is shown
- [ ] wire FeatureFlagsModule into src/app.module.ts
