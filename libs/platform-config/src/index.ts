// libs/platform-config/src/index.ts
//
// WHAT      Public surface of platform-config: raw env reader.
// WHY HERE  every deployable reads config through this lib.
// WHY NOT   per-app dotenv loaders: precedence and validation drift.

export { readProcessEnv, type RawEnv } from './env.js';
