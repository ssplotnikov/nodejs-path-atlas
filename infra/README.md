# infra

Everything needed to run Atlas, environment by environment. Nothing here contains secrets.

| Folder       | Purpose                                                                             | Stage |
| ------------ | ----------------------------------------------------------------------------------- | ----- |
| `local/`     | docker compose: postgres, redis, broker, otel, jaeger, mailhog, prometheus, grafana | 1     |
| `docker/`    | reference Dockerfile template (multi-stage, distroless, non-root)                   | 1     |
| `k8s/`       | plain manifests: deployment, service, hpa, pdb, netpol, ingress                     | 5     |
| `helm/`      | one chart reused by all services                                                    | 5     |
| `terraform/` | managed infra: DB, cache, broker, buckets, KMS                                      | 7     |

Rules:

- `local` up with one command, healthchecks everywhere, deterministic startup order.
- staging and prod differ in **size**, never in **shape** (same probes, same migration path).
- no secrets in this folder; use `.env.example` + secret manager references.
