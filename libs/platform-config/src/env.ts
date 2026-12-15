// libs/platform-config/src/env.ts
//
// WHAT      readProcessEnv(): the ONLY place in the repo allowed to touch process.env.
// WHY HERE  one read point makes config testable and lets schemas validate a plain record.
// WHY NOT   process.env in modules/bootstrap: untestable, unvalidated, and impossible to audit.

export type RawEnv = Readonly<Record<string, string | undefined>>;

export function readProcessEnv(): RawEnv {
  return { ...process.env };
}
