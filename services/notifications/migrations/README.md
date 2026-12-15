# notifications migrations

Forward-only SQL migrations for this service. One datastore per service: never read another service's tables.

**Belongs here**
- NNNN_<verb>_<noun>.sql, reviewed like code
- every multi-tenant table starts with tenant_id
- indexes for every FK and list query

**Does NOT belong here**
- down migrations (roll forward, or restore from backup)
- schema edits outside migrations
- cross-service joins

**TODO(you)**
- [ ] write 0001_init.sql when this service gets its first table
- [ ] EXPLAIN ANALYZE the hot list query
- [ ] document idempotency vs checksum failure in docs/journal/
