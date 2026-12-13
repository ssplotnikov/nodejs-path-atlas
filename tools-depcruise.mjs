// tools-depcruise.mjs — `pnpm arch`.
// Split of duties with ESLint (tooling/eslint-config/index.js):
//   ESLint sees one file at a time, so it polices layers *inside* a module.
//   dependency-cruiser sees the whole graph, so it polices *module-to-module* edges — the
//   "another module may import only its <module>.module.ts + ports/dto" law from docs/03.
//   That law cannot be an ESLint pattern: it depends on the importing module's own name.
/** @type {import('dependency-cruiser').IConfiguration} */
export default {
  forbidden: [
    {
      name: "no-circular",
      severity: "error",
      comment:
        "Circular modules are a design smell. Fix order (docs/04 §2): event -> split the module -> move to shared-kernel -> only then forwardRef.",
      from: {},
      to: { circular: true },
    },
    {
      name: "domain-must-stay-pure",
      severity: "error",
      comment: "domain/ may not reach npm at all: no Nest, no ORM, no HTTP, no zod (docs/04 §3).",
      from: { path: "src/modules/[^/]+/domain/" },
      // path-based, not dependencyTypes: an uninstalled package still shows up as a path and
      // must be caught, otherwise the rule only works once deps exist (i.e. too late).
      to: { path: "(^|/)node_modules/" },
    },
    {
      name: "no-cross-module-internals",
      severity: "error",
      comment:
        "module A may import module B ONLY via B/<module>.module.ts and exported ports/dto. Deep imports into a sibling module's domain/, application/ or infrastructure/ are forbidden (docs/03 dependency law); pass an id, call a port, or publish an event.",
      from: { path: "src/modules/([^/]+)/" },
      to: {
        path: "src/modules/[^/]+/(domain|application|infrastructure)/",
        // Two escape hatches, and only these: a sibling's published ports (application/ports,
        // where the interface + DI token live) and its transport DTOs (api/dto). Everything
        // else — entities, use-cases, adapters, ORM entities — stays private to its module.
        pathNot: ["src/modules/$1/", "src/modules/[^/]+/(application/ports|api/dto)/"],
      },
    },
  ],
  options: {
    doNotFollow: { path: "node_modules" },
    exclude: { path: "(^|/)(dist|coverage|node_modules|migrations|test)/" },
    tsPreCompilationDeps: true,
    reporterOptions: { text: { highlightFocused: true } },
  },
};
