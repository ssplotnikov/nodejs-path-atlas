# 15 — How it all starts (run order, every command, what "started" means)

You do not "start the project" in one move. There are **four layers**, and each one must be up before
the next makes sense. Starting them out of order is the #1 source of confusing first-day errors.

```
1. infra containers     postgres, redis, broker  +  observability (otel, jaeger, prometheus, grafana, mailhog)
        ↓ (needs healthy)
2. migrate              DB schema applied (and seeds, once)
        ↓ (needs schema)
3. app processes        monolith (API)  ·  worker-scheduler (relay/cron)  ·  cli (on demand)
        ↓ (optional)
4. edge                 nginx (stage 5+, only if you want one entry point)
        ↓
5. clients              curl · k6 · grafana · jaeger · mailhog
```

Expected time from zero: **~4 minutes** first time (images pull), ~20 seconds after.

______________________________________________________________________

## 0. Prerequisites (once per machine)

```bash
node -v            # >= 20.11
corepack enable && corepack prepare pnpm@9.12.0 --activate
pnpm -v            # 9.x
docker -v && docker compose version
```

Docker Desktop must be **running** (whale icon steady). Without it, steps 1 and 2 are impossible.

## 1. Install workspace dependencies (once per change of package.json)

```bash
cd ~/Documents/personal/nodejs-path-atlas
pnpm install
```

Expected: `node_modules` at root + `node_modules/.pnpm`. Nothing compiles yet — that is normal until
`apps/atlas-monolith/src/main.ts` exists (docs/13 step 8).

## 2. Start infrastructure

```bash
cp infra/local/.env.example infra/local/.env     # once
pnpm infra:up
docker compose -f infra/local/docker-compose.yml ps
```

Expected: postgres, redis, broker → `healthy`; otel-collector, jaeger, prometheus, grafana, mailhog → `running`.

What each container is for, and when **you** actually need it:

| Container         | Port (host)      | Needed from | Why                                                                  |
| ----------------- | ---------------- | ----------- | -------------------------------------------------------------------- |
| postgres          | 5433             | stage 2     | the only source of truth; non-default port so a wrong config is loud |
| redis             | 6380             | stage 5     | cache, distributed lock, rate limit, idempotency store               |
| broker (rabbitmq) | 5672 / UI 15672  | stage 4     | outbox relay, consumers, DLQ                                         |
| otel-collector    | 4317/4318        | stage 5     | receives OTLP from the app                                           |
| jaeger            | 16686            | stage 5     | trace UI                                                             |
| prometheus        | 9090             | stage 5     | scrapes /metrics                                                     |
| grafana           | 3001             | stage 5     | dashboards (anonymous admin locally)                                 |
| mailhog           | 8025 / SMTP 1025 | stage 4     | fake email inbox for Notifications                                   |

**Minimal path:** at stage 1 you need **nothing** running — the health endpoint with no dependencies works.
Start `postgres` alone when you reach stage 2: `docker compose -f infra/local/docker-compose.yml up -d postgres`.

## 3. Apply the schema (stage 2 onwards)

```bash
# once migrations exist (docs/13 step 12)
docker compose -f infra/local/docker-compose.yml exec postgres \
  psql -U atlas -d atlas -c 'select 1'
```

Then your migration runner (`tooling/scripts` or the ORM CLI you chose in ADR-0003).
Expected: tables `orders, order_lines, idempotency_keys, outbox, audit_entries` exist:
`psql -U atlas -d atlas -c '\dt'`.
Optional but recommended: an **idempotent seed** (tenant + member + 2 SKUs) so every restart has data.

## 4. Build and start the app

```bash
pnpm --filter @atlas/app-atlas-monolith build
PORT=3000 node apps/atlas-monolith/dist/main.js
```

Dev loop alternative (rebuild + restart on change):

```bash
pnpm --filter @atlas/app-atlas-monolith dev
```

Expected first lines (structured, no secrets):

```
{"level":"info","service":"atlas-monolith","env":"development","port":3000,"commit":"<sha>","msg":"listening"}
```

If the process exits non-zero in < 2s → config validation failed. That is **correct behaviour**; read the
single error line, fix the env var, restart.

## 5. Prove it is actually alive

```bash
curl -i localhost:3000/health/live                  # 200, no DB touched
curl -i localhost:3000/health/ready                 # 200; 503 if postgres is stop()ed
curl -i localhost:3000/metrics | head               # stage 5+
curl -i localhost:3000/v1/orders                    # 401 once authz exists (deny by default)
```

Smoke list for "the whole system is up" (tick all before you believe it):

```
[ ] /health/live = 200
[ ] /health/ready = 200, and = 503 with postgres stopped, then 200 again after pnpm infra:up
[ ] one write path works: POST creates a row (verify with psql)
[ ] duplicate request with the same idempotency key creates ONE row
[ ] one span visible in Jaeger for that request
[ ] one line in prometheus targets is UP, and /metrics exposes your counters
[ ] mailhog received the notification email (stage 4)
[ ] worker-scheduler relay: outbox rows go published_at != null
```

## 6. Background worker (stage 4+)

```bash
pnpm --filter @atlas/app-worker-scheduler build
node apps/worker-scheduler/dist/main.js
```

Rules that must hold: it is a **singleton** (never run N copies), it publishes the outbox, runs cron,
replays the DLQ. Stop the broker and watch its lag metric grow — that is the correct behaviour, not a bug.

## 7. Ops CLI (stage 4+)

```bash
node apps/cli/dist/main.js replay --queue notifications --id <dlqId> --yes
node apps/cli/dist/main.js seed --tenants 2 --yes
```

Destructive commands require `--yes` and print a machine-readable summary.

## 8. nginx — is it needed?

**Short answer: no, not until stage 5, and never locally to "make it work".**

Why it is not needed before:

- Every component is reachable directly on localhost; an edge adds no capability at this stage.
- Adding it early gives you the classic false-positive: "it works through nginx but not directly" →
  you now debug two systems instead of one.

When it *does* become real: production routing, TLS termination, tenant-aware rate limiting, request
size limits, single public entry point — i.e. when a gateway/ingress exists (stage 5). Locally you can
simulate that shape with the optional profile included in the compose file (dev only, port 8080):

```bash
docker compose -f infra/local/docker-compose.yml --profile edge up -d nginx
curl -i localhost:8080/health/live          # proxied to your app on :3000
open http://localhost:8080/v1/orders
```

What it demonstrates (and why it is worth doing once): one entry point, `X-Request-Id` generation,
`client_max_body_size`, `proxy_read_timeout`, and a per-IP rate limit. In K8s the equivalent is the
Ingress you already have in `infra/k8s/ingress.yaml` — same ideas, different YAML.

Do **not** use nginx to terminate TLS locally or to "fix" CORS. In dev, hit the app directly; in prod,
the edge does it. If you need HTTPS locally, prefer a self-signed cert on the app or a tunnel — one
moving part, not two.

## 9. Stop / reset / clean

```bash
pnpm infra:down                                   # stop containers (keeps volumes)
docker compose -f infra/local/docker-compose.yml down -v   # wipe DB data
docker compose -f infra/local/docker-compose.yml rm -f nginx
git clean -xdf node_modules '*/dist' '*/tsconfig.tsbuildinfo'
```

Rule: **never** wipe volumes while you are mid-debugging a transaction problem — you will lose the
evidence (locks, query plans, outbox rows) that proves the diagnosis.

## 10. Troubleshooting: symptom → cause

| Symptom                             | Cause                                                       | Fix                                                         |
| ----------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- |
| `port is already allocated`         | infra or a previous app still running                       | `pnpm infra:down`; `lsof -i :3000`                          |
| `ECONNREFUSED 5432`                 | using the default port instead of 5433                      | fix `*_DB_URL`, the compose maps 5433                       |
| `password authentication failed`    | `.env` not copied / changed user                            | `cp infra/local/.env.example infra/local/.env`              |
| app exits code 1 instantly          | config validation failed (by design)                        | read the single error line                                  |
| `/health/ready` 503 but app "works" | DB down or draining flag stuck                              | `ps` the container, check pool metric                       |
| traces missing in Jaeger            | OTel not initialised before app creation, or collector down | init order in `main.ts`, `docker compose ps otel-collector` |
| grafana has no data                 | prometheus target not wired                                 | fix `infra/local/prometheus.yml` target, reload             |
| mailhog empty                       | SMTP not configured / notification consumer not running     | check `.env` SMTP host `localhost:1025`, start worker       |
| nginx 502                           | upstream app not on :3000 inside the container's view       | `host.docker.internal` mapping, app listening on 0.0.0.0    |
| everything "works" but no data      | you hit a cached/other DB                                   | confirm port 5433 and service name in logs                  |

## 11. One-command reality (target state, stage 5)

```bash
pnpm infra:up && pnpm --filter '@atlas/app-*' build && node apps/atlas-monolith/dist/main.js
```

Wrap it in `tooling/scripts/dev.sh` and make CI use the same primitives. If your startup needs a
README paragraph to work, it is a bug in the developer experience, and you will feel it every day.
