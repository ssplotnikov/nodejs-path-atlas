# commands

One folder per CLI subcommand (non-Nest command handlers).

**Belongs here**
- command name, flags, --yes confirmation for destructive ops
- machine-readable summary output

**Does NOT belong here**
- business rules (call services / use cases)
- Nest controllers

**TODO(you)**
- [ ] idempotent commands; destructive ops require --yes and write an audit record
