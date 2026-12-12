# 07 — Platform & infrastructure

Runtime concerns, split from business concerns. Everything here is a *deliverable*, and each item
answers "how do I run and debug this at 3 a.m.?".

______________________________________________________________________

## 1. Local development (stage 1 onwards)

```
infra/local/docker-compose.yml
  postgres  16      (healthcheck, volume, non-default port if 5432 busy)
  redis     7       (cache + locks + rate limit)
  broker            (rabbitmq or redpanda/kafka — pick ONE, record in ADR)
  otel-collector    (accepts OTLP, exports to console/jaeger)
  jaeger / tempo    (traces UI)
  grafana + prometheus (dashboards, metrics)
  mailhog           (fake email for Notifications)
```

Rules: one command to start (`pnpm infra:up`), copy `.env.example` → `.env`, no real secrets locally,
every service container has a healthcheck so compose ordering is deterministic.

## 2. Build & image

- Multi-stage Dockerfile: `deps` → `build` → `runtime`. Runtime = distroless/node, **non-root**,
  no dev deps, no source, `NODE_ENV=production`, `--enable-source-maps`.
- pnpm workspace builds need the full workspace in the build stage, only `dist` + prod deps in runtime.
- `HEALTHCHECK` + graceful `SIGTERM` handling are part of "done", not ops' problem.
- One image per deployable; tag with git sha, never `latest` in an environment.
- Image size target: < 200 MB; scan with Trivy in CI; fail on HIGH/CRITICAL.

## 3. Configuration & secrets

| Env   | Source                                                  | Rule                                   |
| ----- | ------------------------------------------------------- | -------------------------------------- |
| local | `.env` (gitignored) + `.env.example` (committed)        | fake credentials only                  |
| CI    | ephemeral, injected per job                             | no prod secrets in CI for tests        |
| prod  | secret manager (Vault/AWS SM) → K8s secret or CSI mount | never in image, never in repo, rotated |

Validation at boot with a schema; app refuses to start on invalid config (fail fast, fail loud).
Every env var is prefixed per service (`ORDERING_DB_URL`) so a shared cluster stays debuggable.

## 4. CI/CD pipeline (order matters, cheap checks first)

```
1 install (cache)          → 6 integration tests (Testcontainers)
2 lint + format check      → 7 contract tests (pact / schema compat)
3 typecheck                → 8 build images (multi-arch if needed)
4 architecture rules       → 9 vulnerability + secret scan
   (dependency-cruiser)    → 10 push + sign
5 unit tests               → 11 deploy staging → smoke → manual gate → prod (canary)
```

- Every step must be runnable locally with the same command (`pnpm verify`).
- Cache turbo outputs; failing fast on lint saves 10 minutes per PR.
- Deploy = same artifact promoted, never rebuilt per env.
- Rollback must be one action; document it in the service README.

## 5. Orchestration (stage 5+, not earlier)

- Deployment: rolling with `maxUnavailable: 0`, readiness probe gates traffic, PDB keeps quorum.
- Resources: requests = measured p50 usage; limits = 2× requests for Node (GC headroom), never
  memory limit == request with a 512 MB heap default.
- HPA on CPU **and** queue lag for consumers; scale-to-zero only for cron/CLI.
- NetworkPolicy: default deny, allow only declared dependencies (this makes "who calls whom" real).
- ConfigMaps for non-secrets; secrets via CSI/External Secrets; no `kubectl edit` in prod.
- Jobs: `worker-scheduler` is a singleton (leader election or `replicas: 1` + lock), never part of the API.
- Namespaces per environment; resource quotas so one service cannot starve the cluster.

## 6. Observability contract (every service, no exceptions)

| Signal  | Minimum                                                                       | Where              |
| ------- | ----------------------------------------------------------------------------- | ------------------ |
| Logs    | JSON, level, service, env, traceId, tenantId (never PII/body)                 | stdout → collector |
| Metrics | RED per route; queue lag; DB pool wait; event-loop lag; heap                  | /metrics           |
| Traces  | one span per inbound request, outbound HTTP, DB query, broker publish/consume | OTLP               |
| Health  | `/health/live`, `/health/ready` (dependencies + shutdown flag)                | k8s probes         |
| Profile | on-demand heap/CPU snapshot command in runbook                                | stage 6+           |

Sampling: head sample ~10 % in prod, tail-sample all errors and > p99 latency.
Cardinality rules: allowed label set per metric; tenant/user ids are **not** metric labels.

## 7. Security baseline (checklist, not a project)

- [ ] TLS everywhere, HSTS, secure cookies; CORS allowlist from config
- [ ] global authN guard + explicit `@Public()`; authz in use-case too
- [ ] rate limit per tenant + per route at the gateway; body/upload size limits; query timeouts
- [ ] DB user per service, least privilege, no DDL rights for app users
- [ ] dependency scanning, secret scanning, image scanning in CI
- [ ] audit log for authN/authZ/money/admin actions, tamper-evident (hash chain)
- [ ] PII classified + redacted in logs; erasure path documented (crypto-shredding)
- [ ] threat model file per service, reviewed each stage

## 8. Cost & capacity hygiene

- Cost per 1k requests / per tenant computed quarterly in `docs/blueprint.md`.
- Log volume is the usual surprise: sample, drop bodies, set retention 7–14 days hot.
- Metric cardinality is the second: bounded label sets only.
- Right-size: measured p95 CPU, not guesswork; spot/preemptible for batch and CI.

## 9. Environments

| Env     | Purpose                                 | Data                 | Access                    |
| ------- | --------------------------------------- | -------------------- | ------------------------- |
| local   | dev loop                                | seeds, docker        | you                       |
| CI      | automated tests                         | ephemeral containers | pipeline                  |
| staging | prod-like, deploy rehearsal, load tests | anonymised subset    | team                      |
| prod    | real tenants                            | real                 | break-glass only, audited |

Rule: staging must differ from prod in *size*, never in *shape* (same migration path, same probes,
same secrets mechanism) — otherwise staging green means nothing.
