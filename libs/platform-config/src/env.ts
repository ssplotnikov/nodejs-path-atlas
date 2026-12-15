// The ONLY place in the repo allowed to touch process.env (docs/16).
// Apps receive a plain record and validate it against their own schema.

export type RawEnv = Readonly<Record<string, string | undefined>>;

export function readProcessEnv(): RawEnv {
  return { ...process.env };
}
