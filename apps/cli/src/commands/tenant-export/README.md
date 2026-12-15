# tenant-export

CLI subcommand: export or delete a tenant (confirmation + audit required).

**Belongs here**
- argument parsing, confirmation prompt, summary output

**Does NOT belong here**
- domain logic
- direct DB access (use service APIs/ports)

**TODO(you)**
- [ ] print machine-readable summary; support --dry-run where safe
