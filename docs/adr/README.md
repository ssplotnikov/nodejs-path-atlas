# ADR backlog — decisions you must make while building Atlas

Do not copy-paste opinions: decide, write the ADR, then implement. One page max each.
`Door` column tells you how much thinking is required.

| #    | Decision to make                                   | Stage | Door                       | Options you should weigh                                                                                                         |
| ---- | -------------------------------------------------- | ----- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 0001 | Monorepo vs polyrepo                               | 1     | two-way                    | pnpm+turbo, Nx, polyrepo                                                                                                         |
| 0002 | Modular monolith first (no services yet)           | 1     | one-way (ish)              | monolith, services now, serverless                                                                                               |
| 0003 | ORM/query layer behind a port                      | 2     | two-way (if behind a port) | Prisma, TypeORM, Kysely/Drizzle, raw SQL                                                                                         |
| 0004 | ID strategy (uuid v7 vs bigserial vs ULID)         | 2     | one-way                    | index locality vs guessability vs client generation                                                                              |
| 0005 | Money representation and rounding policy           | 2     | one-way                    | minor units + currency, decimal type                                                                                             |
| 0006 | Multi-tenancy model                                | 3     | one-way                    | shared schema + tenant_id, schema-per-tenant, DB-per-tenant                                                                      |
| 0007 | Session model                                      | 3     | one-way (ish)              | JWT + refresh rotation, opaque sessions                                                                                          |
| 0008 | AuthZ model and enforcement points                 | 3     | one-way (ish)              | RBAC in guard only, RBAC+ABAC, external PDP                                                                                      |
| 0009 | Audit log storage & tamper evidence                | 3     | one-way                    | hash chain table, append-only store, WORM bucket                                                                                 |
| 0010 | Broker choice & delivery semantics                 | 4     | one-way                    | Redis Streams, RabbitMQ, Kafka/Redpanda                                                                                          |
| 0011 | Outbox vs publish-after-commit                     | 4     | one-way                    | outbox+relay, CDC, transactional produce                                                                                         |
| 0012 | Idempotency strategy for API and consumers         | 4     | one-way                    | key+fingerprint table, inbox table, business-key unique                                                                          |
| 0013 | Saga style for the money path                      | 4     | one-way                    | orchestration state machine, choreography                                                                                        |
| 0014 | Which context to extract first, and why            | 5     | one-way                    | notifications (low risk), identity (high learning)                                                                               |
| 0015 | Sync vs async boundary contract (OpenAPI/AsyncAPI) | 5     | one-way                    | REST+events, gRPC internal, GraphQL                                                                                              |
| 0016 | Event envelope and schema versioning rules         | 5     | one-way                    | versioned topic, versioned field, schema registry                                                                                |
| 0017 | Observability stack and sampling policy            | 6     | two-way                    | OTel+tempo, vendor APM                                                                                                           |
| 0018 | SLO targets and error-budget policy                | 6     | two-way                    | per journey, per endpoint                                                                                                        |
| 0019 | Caching tiers and invalidation contract            | 6     | one-way (ish)              | cache-aside, versioned keys, no cache                                                                                            |
| 0020 | Read model / projection approach for analytics     | 7     | one-way                    | CDC, event projections, nightly ETL                                                                                              |
| 0021 | Retention & erasure policy (PII, audit)            | 7     | one-way                    | crypto-shredding, redaction, TTL per class                                                                                       |
| 0022 | Deployment topology and scaling policy             | 7     | two-way                    | rolling, canary, blue-green; HPA metrics                                                                                         |
| 0023 | Postgres major version + upgrade policy            | 1     | one-way (major bumps)      | **17.12 chosen** (matches other local project); pin exact tag, minor bumps monthly, major bumps = dump + restore, never in place |

