// eslint.config.mjs — repo-wide entry point.
// Apps run `eslint src` from their own folder; flat config resolves upward to this file,
// so one config covers apps/, services/ and libs/ without per-package copies.
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

import createConfig from "@atlas/eslint-config";

// dirname(...) rather than import.meta.dirname: identical value, but typed by every TS setup
// without depending on which @types/node is installed.
export default createConfig({ tsconfigRootDir: dirname(fileURLToPath(import.meta.url)) });
