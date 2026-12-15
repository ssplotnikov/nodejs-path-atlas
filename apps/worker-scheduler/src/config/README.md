# config

Typed, validated env schema for worker-scheduler. process.env is read once in @atlas/platform-config; this folder only defines the schema.

**Belongs here**
- env.schema.ts — zod schema + InvalidEnvError + parseEnv(raw)
- typed config object exported to main.ts/bootstrap

**Does NOT belong here**
- process.env reads
- secrets with defaults
- feature code

**TODO(you)**
- [ ] list every var this process reads (docs/16-environment-variables.md)
- [ ] secrets have no defaults: missing -> invalid
- [ ] invalid value -> one-line error + exit 1
