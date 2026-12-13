# new-module generator

The paved road (docs/03, docs/14): creating a feature module must be one command, so nobody
invents `controllers/` + `services/` again because "it was faster".

```bash
pnpm gen:module payments                     # apps/atlas-monolith/src/modules/payments
pnpm gen:module order-items --app ordering   # services/ordering/src/modules/order-items
pnpm gen:module carts --force                # backfill missing folders/docs in an existing module
```

## What it writes

- the module tree: `api/ application/ domain/ infrastructure/` and their sub-folders
- a `README.md` in **every** folder: what belongs there, what does not, the TODO list, and the
  lint/arch rule that enforces it — so the explanation lives where the code goes, not only in docs
- `<module>.module.ts` with the public-surface contract in a comment
- the module `README.md`: one-sentence test, folder map, build order, decisions to record

## What it never does

- **No business logic.** Bodies are `TODO(you)` with the invariants spelled out.
- **Never overwrites your files.** `--force` only backfills missing folders/READMEs; an existing
  `<module>.module.ts` or module README is left untouched.
- **Never touches `app.module.ts`.** Wiring is a composition decision and a one-line diff you
  should see in review.

## Adding a folder to the paved road

Edit `FOLDERS` in `index.mjs`. One entry = one generated README; that array is the single place
that defines where code may live in this repo.
