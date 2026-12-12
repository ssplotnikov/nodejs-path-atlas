# infra/local

```bash
cp infra/local/.env.example infra/local/.env
pnpm infra:up        # postgres:5433, redis:6380, rabbitmq:15672 (atlas/atlas)
                     # jaeger:16686, grafana:3001, prometheus:9090, mailhog:8025
```

Port choices are non-default on purpose: if a service silently connects to *your local* postgres
instead of the container, you want to notice immediately.

TODO(you):
- [ ] `otel-collector.yaml` and `prometheus.yml` exist as real config — verify spans arrive in Jaeger.
- [ ] add a seed script for tenants/members/skus (idempotent, safe to re-run).
- [ ] decide broker once (RabbitMQ vs Redpanda) and delete the other block. ADR-0010.
