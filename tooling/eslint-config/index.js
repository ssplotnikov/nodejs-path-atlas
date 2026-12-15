// tooling/eslint-config/index.js
// One preset for the whole monorepo. Flat config (ESLint >= 9) — entry point is eslint.config.mjs.
//
// What this file enforces (docs/03 "Dependency law", docs/04 "Layer responsibilities"):
//   api -> application -> domain ; infrastructure -> application + domain ; domain -> nothing
//   plus no Nest/ORM/HTTP/zod leaking into the inner layers.
//
// How, and why exactly this way:
//   * Layer DIRECTION (which folder may import which folder) is a *path* question, so it is
//     eslint-plugin-import "no-restricted-paths" zones: they compare resolved file paths.
//     no-restricted-imports cannot do it — it matches import *specifiers*, not file location.
//   * Banned PACKAGES per layer is a *specifier* question, so it is no-restricted-imports with
//     gitignore-style "patterns" ("@nestjs/**" crosses "/", "@nestjs/*" does not).
//   * Cross-module deep imports (modules/orders -> modules/carts/domain) need the importing
//     module's own name, which no static ESLint pattern can infer. That check lives in
//     tools-depcruise.mjs (`pnpm arch`); ESLint keeps the intra-module law fast and local.
import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import importPlugin from "eslint-plugin-import";
import tseslint from "typescript-eslint";

/** Folders that never carry source we lint. */
export const ignores = [
  "**/dist/**",
  "**/coverage/**",
  "**/node_modules/**",
  "**/*.d.ts",
  "**/.turbo/**",
];

/** Layers, per docs/03 "Anatomy of one deployable app". Globs are matched against paths as ESLint reports them. */
const LAYERS = {
  domain: "**/src/modules/*/domain/**",
  application: "**/src/modules/*/application/**",
  infrastructure: "**/src/modules/*/infrastructure/**",
  api: "**/src/modules/*/api/**",
};

const NEST = ["@nestjs", "@nestjs/**"];
// Application-layer exception: use-cases ARE Nest providers (@Injectable/@Inject from
// @nestjs/common). What must stay out of application/ is the transport toolkit — those are the
// adapters that make a use-case untestable without an HTTP server.
const NEST_TRANSPORT = [
  "@nestjs/platform-express", "@nestjs/platform-express/**",
  "@nestjs/platform-fastify", "@nestjs/platform-fastify/**",
  "@nestjs/swagger", "@nestjs/swagger/**",
  "@nestjs/config", "@nestjs/config/**",
  "@nestjs/axios", "@nestjs/axios/**",
  "@nestjs/microservices", "@nestjs/microservices/**",
  "@nestjs/graphql", "@nestjs/graphql/**",
];
const ORM = ["typeorm", "typeorm/**", "@prisma/client", "@prisma/client/**", "@mikro-orm/**", "knex", "knex/**", "pg", "pg/**", "pg-promise", "drizzle-orm", "drizzle-orm/**"];
const HTTP = ["express", "express/**", "fastify", "fastify/**", "axios", "axios/**", "undici", "undici/**", "node:http", "node:https", "http", "https"];
const VALIDATION = ["zod", "zod/**", "joi", "joi/**", "class-validator", "class-transformer"];
const PLATFORM_INFRA = ["@atlas/platform-postgres", "@atlas/platform-redis", "@atlas/platform-messaging", "@atlas/platform-http", "@atlas/platform-telemetry", "@atlas/platform-config"];
const NODE_IO = ["node:fs", "fs", "node:crypto", "crypto", "node:net", "node:dgram"];

/**
 * @param {string[]} group
 * @param {string} message
 * @returns {import("eslint").Linter.RulesRecord}
 */
const packageBans = (group, message) => ({
  "no-restricted-imports": ["error", { patterns: [{ group, message }] }],
});

/**
 * @param {{ tsconfigRootDir: string }} options
 *   tsconfigRootDir must be the monorepo root: type-aware rules (recommendedTypeChecked) and
 *   import/no-cycle only work when every package tsconfig.json is discoverable from there.
 */
export default function createConfig({ tsconfigRootDir }) {
  return defineConfig([
    { ignores },

    js.configs.recommended,
    ...tseslint.configs.recommendedTypeChecked,

    // Type info only exists for files a tsconfig owns. Config scripts (eslint.config.mjs,
    // tools-depcruise.mjs, this preset) are deliberately outside every tsconfig, so they are
    // excluded from the type-aware parser and from the rules that need types. Otherwise the
    // project service fails the whole file at parse time ("was not found by the project service").
    {
      files: ["**/*.{js,mjs,cjs}"],
      ...tseslint.configs.disableTypeChecked,
      languageOptions: { parserOptions: { projectService: false, project: false } },
    },

    {
      files: ["**/*.{ts,mts,cts}"],
      languageOptions: {
        parserOptions: {
          // projectService replaces "project": it resolves each file's nearest tsconfig,
          // so one root config type-checks every package without a hand-maintained file list.
          projectService: true,
          tsconfigRootDir,
        },
      },
      plugins: { import: importPlugin },
      settings: {
        "import/resolver": {
          // Without this, TS path aliases do not resolve and import/no-cycle reports nothing.
          // Explicit workspace globs, not `${tsconfigRootDir}/**`: a ** glob also matches
          // node_modules tsconfigs and the resolver then fails on packages it cannot read.
          typescript: {
            alwaysTryTypes: true,
            project: [
              `${tsconfigRootDir}/apps/*/tsconfig.json`,
              `${tsconfigRootDir}/services/*/tsconfig.json`,
              `${tsconfigRootDir}/libs/*/tsconfig.json`,
            ],
          },
        },
      },
      linterOptions: {
        // A disable directive that suppresses nothing is debt — fail the build on it.
        reportUnusedDisableDirectives: "error",
      },
      rules: {
        // TODO item 2. "allowed via a disable + reason + expiry" cannot be expressed by this
        // rule alone (ESLint has no comment metadata); until a local rule exists the discipline
        // is review-enforced, and reportUnusedDisableDirectives removes the stale ones.
        "@typescript-eslint/no-explicit-any": "error",

        // TODO item 3. depth/external bounds keep the rule affordable on a real graph.
        "import/no-cycle": ["error", { maxDepth: 8, ignoreExternal: true }],

        // TODO item 5, half one: import hygiene.
        "import/order": [
          "error",
          {
            groups: ["builtin", "external", "internal", "parent", "sibling", "index", "type"],
            "newlines-between": "always",
            alphabetize: { order: "asc", caseInsensitive: true },
          },
        ],
        "import/no-duplicates": "error",
        "@typescript-eslint/consistent-type-imports": ["error", { prefer: "type-imports", fixStyle: "inline-type-imports" }],

        "no-console": ["error", { allow: ["error", "warn"] }],

        // TODO item 5, half two: naming. Only what a rule can judge without lying:
        // role suffixes (OrderController, PostgresOrderRepository, OrderPlacedEvent, ...) stay a
        // review checklist, because "Money" is a correct class name and no pattern distinguishes
        // it from the "wrong" suffixed neighbour.
        "@typescript-eslint/naming-convention": [
          "error",
          { selector: "default", format: ["camelCase"], leadingUnderscore: "forbid", trailingUnderscore: "forbid" },
          { selector: "variable", format: ["camelCase", "UPPER_CASE"] },
          { selector: "function", format: ["camelCase", "PascalCase"] },
          { selector: "parameter", format: ["camelCase", "PascalCase"], leadingUnderscore: "allow" },
          { selector: "typeLike", format: ["PascalCase"] },
          { selector: "enumMember", format: ["UPPER_CASE", "PascalCase"] },
          { selector: "import", format: ["camelCase", "PascalCase", "UPPER_CASE"] },
          // external payloads (DB columns, JSON, headers, ORM metadata) are not ours to rename
          { selector: ["objectLiteralProperty", "typeProperty", "classProperty"], format: null },
        ],
      },
    },

    // ---- Layer direction: path-based zones --------------------------------------
    {
      files: ["**/src/**/*.ts"],
      rules: {
        "import/no-restricted-paths": [
          "error",
          {
            zones: [
              { target: LAYERS.domain, from: LAYERS.application, message: "domain must not know application (docs/04 §3: domain has zero dependencies)" },
              { target: LAYERS.domain, from: LAYERS.infrastructure, message: "domain must not know infrastructure — import a port instead" },
              { target: LAYERS.domain, from: LAYERS.api, message: "domain must not know the transport layer" },
              { target: LAYERS.application, from: LAYERS.infrastructure, message: "application depends on ports, not adapters" },
              { target: LAYERS.application, from: LAYERS.api, message: "application must not import controllers/DTOs (docs/04 §3)" },
              { target: LAYERS.infrastructure, from: LAYERS.api, message: "infrastructure must not import controllers/DTOs" },
            ],
          },
        ],
      },
    },

    // ---- Layer bans on packages: specifier-based --------------------------------
    {
      files: [LAYERS.domain],
      rules: packageBans(
        [...NEST, ...ORM, ...HTTP, ...VALIDATION, ...PLATFORM_INFRA, ...NODE_IO],
        "domain layer: no framework, no ORM, no I/O, no validation lib. docs/04 §3 — must unit-test with zero mocks.",
      ),
    },
    {
      files: [LAYERS.application],
      rules: packageBans(
        [...NEST_TRANSPORT, ...ORM, ...HTTP],
        "application layer: only @nestjs/common (DI) from Nest — no HTTP transport packages, no ORM, no direct HTTP. Depend on ports (docs/04 §3).",
      ),
    },
    {
      files: [LAYERS.api],
      rules: packageBans(ORM, "api layer: no ORM. Controllers are thin: map DTO -> command, call one use-case (docs/04 §1)."),
    },

    // ---- Tests: fixtures are allowed to be ugly --------------------------------
    // Tests are outside every package tsconfig (src-only include; build excludes test/), so
    // type-aware parsing would fail with "not found by the project service". They get the
    // non-type-checked parser, same as config scripts above; vitest still type-strips them.
    {
      files: ["**/*.test.ts", "**/*.spec.ts", "**/test/**/*.ts", "**/*.fixture.ts"],
      ...tseslint.configs.disableTypeChecked,
      languageOptions: { parserOptions: { projectService: false, project: false } },
      rules: {
        // Spread first: a literal `rules` key would otherwise replace the whole preset map.
        ...tseslint.configs.disableTypeChecked.rules,
        "@typescript-eslint/no-explicit-any": "off",
        "@typescript-eslint/no-unsafe-assignment": "off",
        "@typescript-eslint/no-unsafe-argument": "off",
        "@typescript-eslint/no-unsafe-member-access": "off",
        "@typescript-eslint/no-non-null-assertion": "off",
      },
    },
  ]);
}
