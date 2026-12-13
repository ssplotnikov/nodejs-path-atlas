#!/usr/bin/env node
// tooling/generators/new-module — the paved road for a feature module.
//
// Why this exists (docs/03 "Why vertical slices inside modules/"): the vertical-slice layout only
// survives if creating the right thing is cheaper than creating a controllers/ folder. One
// command, one tree, one public surface, and a README in every folder that says what belongs
// there — so nobody has to guess, and nobody re-invents layer-first.
//
// Usage:
//   pnpm gen:module <module-name> [--app <app-or-service-folder>] [--force]
//   node tooling/generators/new-module/index.mjs order-items --app atlas-monolith
//
// It writes structure, contracts and TODOs, never business logic. Domain stays import-free,
// application talks to ports, infrastructure implements them, api stays thin — the four rules
// ESLint + dependency-cruiser then enforce.
import { mkdir, readFile, writeFile, access } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");

/**
 * Every folder a module may contain, with the rule that keeps it honest.
 * One entry = one generated README. Adding a folder here is how the paved road grows.
 */
const FOLDERS = [
  {
    dir: "api",
    purpose: "Transport in: HTTP/queue entry points and everything that only exists because of them.",
    belongs: ["controllers", "dto", "presenters", "guards/pipes/filters used only by this module"],
    not: [
      "business rules (they live in domain/)",
      "transactions (use-case boundary, docs/04 §3)",
      "repository or ORM access — controllers never touch storage",
    ],
    todo: [
      "one controller per aggregate; each handler: DTO -> command -> ONE use-case -> presenter",
      "map DomainError -> problem+json in the shared exception filter, not here",
      "keep the file readable in one screen; if not, the use-case is doing too little",
    ],
    rule: "ESLint: api/ may not import ORM (docs/04 §3).",
  },
  {
    dir: "api/controllers",
    purpose: "The only place a request becomes a command.",
    belongs: ["@Controller classes, route decorators, one call per handler"],
    not: ["validation logic beyond the DTO", "authZ decisions on business data (guards do the coarse check)", "loops over repositories"],
    todo: [
      "write <aggregate>.controller.ts with one method per endpoint",
      "return a presenter-built response, never an entity",
      "decide the status codes once (201 on create, 202 on accepted async work) and hold them",
    ],
    rule: "arch: controllers are never imported by domain/ or application/.",
  },
  {
    dir: "api/dto",
    purpose: "The wire contract: what a client sends and receives. Nothing more.",
    belongs: ["request/response shapes", "validation decorators", "OpenAPI annotations"],
    not: ["domain entities", "use-case commands (a DTO is not a command — map explicitly)", "computed business values"],
    todo: [
      "create-<name>.request.ts + <name>.response.ts per endpoint",
      "validation rules that need the DB are NOT DTO rules (docs/04 §1) — move them into the use-case",
      "this folder is a published surface: siblings may import these types",
    ],
    rule: "arch: api/dto/* is importable by other modules; everything else in api/ is not.",
  },
  {
    dir: "api/presenters",
    purpose: "Domain result -> response shape. The translation layer that keeps entities private.",
    belongs: ["pure functions/classes with no I/O", "field selection and formatting (dates, money serialization)"],
    not: ["entity mutation", "localization with DB lookups", "anything that can throw a transport error"],
    todo: ["one presenter per response DTO", "decide how money is serialized (minor units + currency) and never deviate"],
    rule: "domain and application never import presenters.",
  },
  {
    dir: "application",
    purpose: "Orchestration: the steps of one business operation, in order, with one transaction boundary.",
    belongs: ["use-cases", "ports (the interfaces this module owns)", "event handlers", "saga/process steps"],
    not: ["ORM or SQL", "HTTP transport packages (@nestjs/platform-*), Request/Response objects", "@nestjs/config — inject a typed config provider instead"],
    todo: [
      "every port this module needs gets an interface + a DI token here",
      "idempotency lives here, not in the controller (docs/04 §3)",
      "no broker/HTTP call inside a DB transaction: write to the outbox",
    ],
    rule: "ESLint: application/ may import @nestjs/common for DI only; no ORM, no HTTP packages.",
  },
  {
    dir: "application/use-cases",
    purpose: "One class = one operation a human or a system asked for.",
    belongs: ["execute(command) as the single public method", "the transaction boundary", "policy checks, idempotency, orchestration"],
    not: ["HTTP concepts (HttpException, status codes)", "queries for other modules' data — call their port", "loops that belong in a domain policy"],
    todo: [
      "name it <verb><noun>.use-case.ts (place-order.use-case.ts)",
      "input = validated + authorized command; output = result type, never an entity",
      "decide the failure modes explicitly and test them with fake ports",
    ],
    rule: "unit tests here use fake ports — zero containers.",
  },
  {
    dir: "application/ports",
    purpose: "The contracts this module publishes to itself and to others: what it needs, not how it is done.",
    belongs: ["repository/gateway/clock/id-generator interfaces", "DI token constants or Symbols"],
    not: ["implementations", "ORM types leaking into the signature", "one port per method (ports group a cohesive capability)"],
    todo: [
      "define <thing>.repository.ts with the token (ORDER_REPOSITORY) and the interface",
      "keep signatures domain-typed, not database-typed (accept Order, not a row)",
      "this folder is a published surface: siblings inject these tokens",
    ],
    rule: "arch: application/ports/* is importable by other modules; adapters are not.",
  },
  {
    dir: "application/event-handlers",
    purpose: "Reactions to facts published by other modules or by this one.",
    belongs: ["@EventHandler-style classes", "idempotent apply-once logic", "translation of an event into a use-case call"],
    not: ["the state ownership of the emitter's aggregate", "synchronous request/response behaviour", "long loops that hold a transaction"],
    todo: [
      "assume every event arrives twice and out of order — dedupe on (eventId) and check versions",
      "record what you consumed, so a replay does not double-charge anyone",
      "on failure: retry with backoff, then DLQ — never swallow",
    ],
    rule: "handlers may only call ports of THIS module; cross-module data comes from the event payload.",
  },
  {
    dir: "domain",
    purpose: "The business rules, expressed as types. The only layer that would survive a framework switch.",
    belongs: ["entities/aggregates with invariants", "value objects", "domain events", "policies", "domain errors"],
    not: ["npm imports at all — no Nest, no ORM, no zod, no HTTP", "I/O of any kind", "transaction management"],
    todo: [
      "make invalid states unrepresentable (private constructors + factories)",
      "prove it: unit tests with zero mocks, milliseconds each",
      "if a rule needs a database to decide, it is not a domain rule",
    ],
    rule: "ESLint + arch: domain/ may not import node_modules (docs/04 §3).",
  },
  {
    dir: "domain/entities",
    purpose: "Aggregates: the consistency boundary of one transaction.",
    belongs: ["<name>.ts with a private constructor and a factory", "state transitions", "invariant checks"],
    not: ["ORM decorators", "public setters that skip invariants", "cross-aggregate navigation (reference by id)"],
    todo: [
      "write the state machine table first (which status may go to which)",
      "one aggregate per transaction; multi-aggregate means events, not a bigger transaction",
      "carry the optimistic-concurrency version on the aggregate",
    ],
    rule: "one file per aggregate; entities never leave the application layer.",
  },
  {
    dir: "domain/value-objects",
    purpose: "Small immutable types that make wrong values unconstructable.",
    belongs: ["Money, Currency, Sku, Quantity, TenantId", "validation in the constructor", "equality + formatting"],
    not: ["primitives wrapped for no reason", "anything mutable", "serialization concerns"],
    todo: [
      "money = integer minor units + currency; no floats anywhere (docs/02)",
      "reject empty/blank/negative at construction, not later in a use-case",
      "if a type is used by every module, it belongs in libs/shared-kernel instead",
    ],
    rule: "shared-kernel stays under ~10 types; the rest belongs to its module.",
  },
  {
    dir: "domain/events",
    purpose: "Facts that already happened. Named in the past tense, versioned, immutable.",
    belongs: ["OrderPlacedEvent-style classes/interfaces", "the version field", "ids + minimal payload"],
    not: ["commands (imperative = a call, not an event)", "full entity dumps", "references to request context"],
    todo: [
      "define <fact>.event.ts with eventId, occurredAt, version, aggregateId, tenantId",
      "payload = what consumers need, not everything you have",
      "breaking change = new version + a migration note, never a silent rename",
    ],
    rule: "wire schemas are mirrored in libs/contracts before implementation.",
  },
  {
    dir: "domain/policies",
    purpose: "Rules that need more than one entity or a decision that is not a method on an aggregate.",
    belongs: ["discount/cancellation/refund rules", "pure functions over domain types", "specifications"],
    not: ["repository lookups", "configuration secrets (pass typed config in)", "side effects"],
    todo: ["write one policy per decision with a table-driven test", "name it after the decision: cancellation-window.policy.ts"],
    rule: "policies are pure: same inputs, same output, no mocks.",
  },
  {
    dir: "domain/errors",
    purpose: "Failure types that mean something in the business language.",
    belongs: ["DomainError subclasses", "stable machine-readable codes", "messages safe to show a user"],
    not: ["HTTP status codes", "stack-trace plumbing", "catch-all Error throws for expected branches"],
    todo: [
      "one error type per failure reason, with a code (docs/04 §5)",
      "map code -> problem+json in the edge filter, once",
      "never leak internal codes or SQL text to the client",
    ],
    rule: "domain errors never import Nest; infrastructure translates only when it must.",
  },
  {
    dir: "infrastructure",
    purpose: "Adapters: the only place this module knows about a technology.",
    belongs: ["repository implementations", "ORM entities + mappers", "outbound clients (ACL)", "outbox writer, publishers, consumers"],
    not: ["business decisions (an if about the business belongs in domain/)", "use-cases", "validation of business rules"],
    todo: [
      "implement each port here and bind it in <module>.module.ts",
      "always enforce the tenant filter in the adapter — ambient context, not a parameter",
      "integration-test it against a real DB/broker (Testcontainers), not a mock",
    ],
    rule: "arch: infrastructure/ may import application/ + domain/; never api/.",
  },
  {
    dir: "infrastructure/persistence",
    purpose: "The database, contained.",
    belongs: ["Postgres<X>Repository", "<X>OrmEntity + mapper", "query builders", "outbox table writer"],
    not: ["transactions opened by repository methods (the use-case owns the boundary)", "domain rules re-implemented in SQL", "cross-module tables"],
    todo: [
      "save/find by aggregate id; return domain objects, never rows",
      "one mapper file per aggregate: row <-> domain, both directions tested",
      "write the migration in migrations/ — forward-only, reviewed",
    ],
    rule: "a repository is never exported from the module; others use the port.",
  },
  {
    dir: "infrastructure/clients",
    purpose: "Outbound calls to other modules or third parties, behind an anti-corruption layer.",
    belongs: ["HTTP/broker clients", "response -> domain type mapping", "timeout/retry/circuit-breaker wiring via platform-http"],
    not: ["retry storms (bounded retries + jitter only)", "credentials in code", "domain rules about the remote system"],
    todo: [
      "every outbound call: explicit timeout, bounded retry, trace propagation (apps README rule)",
      "map remote errors to your own DomainError/InfrastructureError",
      "decide what happens when it is down: fail fast, cache, or queue — write it in the module README",
    ],
    rule: "clients depend on ports, never the other way round.",
  },
  {
    dir: "infrastructure/messaging",
    purpose: "Events leaving and entering this module, with delivery guarantees you can explain.",
    belongs: ["outbox writer, publisher, consumer registrations", "envelope mapping", "DLQ handling"],
    not: ["publishing inside a DB transaction to the broker (write to the outbox instead)", "business logic in the consumer", "unbounded prefetch"],
    todo: [
      "publish via the outbox in the same transaction as the state change",
      "consumers are idempotent; record processed event ids",
      "write the lag alert threshold in the module README",
    ],
    rule: "no inline broker publish as a fallback when the relay is down — ever.",
  },
];

const exists = (p) => access(p).then(() => true, () => false);

/** "order-items" -> "OrderItems". */
const pascal = (kebab) =>
  kebab
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

const folderReadme = (folder, name) => {
  const title = folder.dir;
  const lines = [
    `# ${title}`,
    "",
    folder.purpose,
    "",
    "**Belongs here**",
    ...folder.belongs.map((item) => `- ${item}`),
    "",
    "**Does NOT belong here**",
    ...folder.not.map((item) => `- ${item}`),
    "",
    "**TODO(you)**",
    ...folder.todo.map((item) => `- [ ] ${item}`),
    "",
    `**Enforced by:** ${folder.rule}`,
    "",
    `Part of \`${name}\` module. Read \`../README.md\` for the public surface before importing across modules.`,
    "",
  ];
  return lines.join("\n");
};

/** @param {string} name @param {string} cls */
const moduleFile = (name, cls) => `import { Module } from '@nestjs/common';

/**
 * Capability: ${name} (${cls}Module).
 *
 * One sentence, no "and" (docs/04 §2). If you cannot write it, this is two modules:
 *   "${cls}Module handles <exactly one business capability>."
 *
 * PUBLIC SURFACE — everything a sibling module may touch:
 *   - this file            (typed providers and tokens only)
 *   - application/ports/*  (interfaces consumers may inject)
 *   - api/dto/*            (transport shapes other modules legitimately pass around)
 * Everything else is private, enforced by the arch check (tools-depcruise.mjs).
 *
 * Fill in this order, never all at once:
 *   domain/         entities + value objects + policies  -> unit tests, zero mocks
 *   application/    ports + one use-case                 -> tests with fake ports
 *   infrastructure/ adapter + mapper                     -> integration test (Testcontainers)
 *   api/            controller + DTO + presenter          -> e2e test (status, validation, authz)
 */
@Module({
  imports: [],
  controllers: [],
  providers: [],
  exports: [],
})
export class ${cls}Module {}
`;

/** @param {string} name @param {string} cls @param {string} pkg */
const readmeFile = (name, cls, pkg) => `# ${name}

**Package:** \`${pkg}\` · **Module class:** \`${cls}Module\`

## One sentence (fill it in, no "and")

> ${cls}Module handles ______.

If the sentence needs "and", split the module: two capabilities in one module is the same failure
as \`controllers/\` + \`services/\`, just one level down.

## Public surface

Allowed for other modules: \`${name}.module.ts\`, \`application/ports/*\`, \`api/dto/*\`.
Forbidden (fails \`pnpm arch\`): deep imports into \`domain/\`, \`application/use-cases/\`,
\`infrastructure/\`. Need data from a sibling? Pass an id, inject its port, or subscribe to its event.

## Folder map (each has its own README)

| Folder | What you write there |
| --- | --- |
| \`api/\` | controllers, DTOs, presenters — thin, no rules |
| \`application/\` | use-cases, ports, event handlers — orchestration, one transaction |
| \`domain/\` | entities, value objects, events, policies, errors — zero npm imports |
| \`infrastructure/\` | repository/adapter/clients — technology, no business decisions |

## Build order (do not skip ahead)

1. \`domain/\` — write the invariants as types, then the unit tests (zero mocks)
2. \`application/ports/\` — the interfaces you need, then the uses-case with fake ports
3. \`infrastructure/\` — the adapter + mapper, then an integration test on a real DB
4. \`api/\` — the thin controller, then the e2e test
5. wire it in \`src/app.module.ts\` and bind the port to the adapter in \`${name}.module.ts\`

## TODO(you)

- [ ] write the one-sentence purpose above
- [ ] \`domain/\` — invariants, state machine, money math; \`Money\` from \`@atlas/shared-kernel\`, never float
- [ ] \`application/ports/\` — the interfaces and DI tokens this module owns (repository, clock, id, outbox)
- [ ] \`application/use-cases/\` — one public method, one transaction, idempotency handled here
- [ ] \`infrastructure/\` — adapter + mapper; no business decisions
- [ ] \`api/\` — thin controller: DTO -> command -> one use-case; no rules
- [ ] tests per layer (docs/04 §6): domain unit, use-case with fakes, adapter integration, e2e

## Decisions to record in this file

- transaction boundary, and what is NOT inside it (no broker/HTTP call in a DB tx: use the outbox)
- failure modes you chose explicitly (duplicate submit, price change, relay down)
- what this module emits and consumes (event names + version)
`;

async function main() {
  const argv = process.argv.slice(2);
  const flags = new Set(argv.filter((a) => a.startsWith("--")));
  const appFlag = argv.indexOf("--app");
  const app = appFlag >= 0 ? argv[appFlag + 1] : "atlas-monolith";
  const name = argv.find((a, i) => !a.startsWith("--") && i !== appFlag + 1);

  if (!name) {
    console.error("usage: pnpm gen:module <module-name> [--app <app-folder>] [--force]");
    process.exit(1);
  }
  if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) {
    console.error(`module name must be kebab-case, got: ${name}`);
    process.exit(1);
  }

  const appDir = join(REPO_ROOT, "apps", app);
  const serviceDir = join(REPO_ROOT, "services", app);
  const base = (await exists(appDir)) ? appDir : (await exists(serviceDir)) ? serviceDir : null;
  if (!base) {
    console.error(`no such app or service: ${app} (looked in apps/ and services/)`);
    process.exit(1);
  }

  const moduleDir = join(base, "src", "modules", name);
  if ((await exists(moduleDir)) && !flags.has("--force")) {
    console.error(`${moduleDir} already exists — pass --force to add missing folders/docs only`);
    process.exit(1);
  }

  const cls = pascal(name);
  const pkg = JSON.parse(await readFile(join(base, "package.json"), "utf8")).name;

  for (const folder of FOLDERS) {
    const dir = join(moduleDir, folder.dir);
    await mkdir(dir, { recursive: true });
    const readme = join(dir, "README.md");
    if (!(await exists(readme))) await writeFile(readme, folderReadme(folder, name));
  }

  // Your code and your decisions are never overwritten: only missing files are created.
  for (const [file, body] of [
    [`${name}.module.ts`, moduleFile(name, cls)],
    ["README.md", readmeFile(name, cls, pkg)],
  ]) {
    const path = join(moduleDir, file);
    if (!(await exists(path))) await writeFile(path, body);
  }

  const rel = moduleDir.slice(REPO_ROOT.length + 1);
  console.log(`created/updated ${rel}`);
  console.log("next:");
  console.log(`  1. read ${rel}/README.md, then domain/README.md and write the invariants`);
  console.log(`  2. wire ${cls}Module into src/app.module.ts imports`);
  console.log("  3. domain/ -> application/ports + use-case -> infrastructure/ -> api/");
  console.log("  4. pnpm lint && pnpm typecheck && pnpm arch");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
