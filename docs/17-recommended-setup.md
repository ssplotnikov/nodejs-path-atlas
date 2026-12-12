[lean-ctx gateway: 1 secret(s) redacted]
# 17 — Recommended setup (machine, runtimes, IDE, ports)

Copy-paste setup for a laptop that runs this repo without pain. Verified target: **Apple Silicon
(arm64), 16 GB RAM, macOS**. Linux/Windows WSL2 notes at the end.

---

## 1. Machine budget

| Resource | Minimum | Recommended | Notes |
|---|---|---|---|
| RAM | 8 GB | **16 GB** | idle stack ≈ 530 MB; peak (load test + observability) ≈ 2 GB; K8s adds 2–3 GB |
| CPU | 4 cores | 8–10 cores | Node is single-threaded per process; cores help containers + watch mode |
| Free disk | 20 GB | 50 GB+ | images ≈ 1.5 GB, node_modules ≈ 1 GB, Postgres volumes grow, turbo cache |
| Fan | — | nice to have | MacBook Air throttles on sustained load tests → keep load runs 2–5 min |

## 2. Runtimes (exact versions this repo expects)

| Tool | Version | Install |
|---|---|---|
| Node.js | **20.11 LTS** (22 LTS fine; avoid odd/nightly) | `brew install node@20` or nvm; repo has `.nvmrc` |
| pnpm | **9.12** | `corepack enable && corepack prepare pnpm@9.12.0 --activate` |
| Docker | 24+ | Colima (below), OrbStack, or Docker Desktop |
| Colima | 0.8+ | `brew install colima docker docker-compose` |
| git | 2.40+ | `brew install git` |
| psql (optional) | 16 | `brew install libpq` (client only — the server runs in Docker) |
| k6 (stage 5) | 0.50+ | `brew install k6` |
| jq / yq | any | handier than reading raw JSON |

Check in one line:
```bash
node -v && pnpm -v && docker -v && git -v && (k6 version || true)
```

> Avoid Node 26/nightly: some tooling (ts-node, older test runners) breaks. LTS only.

## 3. Container runtime — the recommended config

```bash
brew install colima docker docker-compose
colima start --cpu 4 --memory 6 --disk 40 --vm-type=vz --mount-type=virtiofs
docker context use colima
docker ps
```
Why these numbers: 6 GB VM leaves 10 GB for macOS + IDE + Node; `-c 4` matches what the stack ever
uses; `vz` (Apple Virtualization) beats QEMU on M-series; `virtiofs` makes bind mounts usable.

Alternatives: OrbStack (fastest, paid for commercial), Docker Desktop (free personal), Podman
(`podman-compose` — compose flags differ slightly), or no Docker at all (see §8).

## 4. Ports this repo uses (nothing else should be on them)

| Port | Owner | Why non-default |
|---|---|---|
| 5433 | postgres | 5432 is often a local install — a wrong URL should fail loudly |
| 6380 | redis | same reasoning |
| 5672 / 15672 | broker (AMQP / UI) | — |
| 1025 / 8025 | mailhog (SMTP / web) | — |
| 4317 / 4318 | otel-collector (gRPC / HTTP) | — |
| 16686 | jaeger UI | — |
| 9090 / 3001 | prometheus / grafana | 3000 is the app |
| 8080 | optional nginx edge | — |
| 3000 | atlas-monolith | — |
| 3001–3003 | api-gateway, bff-web, bff-admin | conflicts with grafana 3001 → change grafana mapping if you run both |
| 3010–3017 | services identity…audit | one port per service so you can run all locally |
| 9100 | fake PSP (optional) | never a real provider locally |

Check what is taken: `lsof -nP -iTCP -sTCP:LISTEN | grep -E '5433|6380|5672|3000'`

## 5. IDE (VS Code) — settings that matter

Committed in `.vscode/settings.json` + `.vscode/extensions.json` (this repo). Key points:
format on save, ESLint as the source of truth, workspace TS version, and **exclude heavy folders**
from search/watch so the Air's CPU is not eaten by the indexer.

Extensions worth installing: ESLint, Prettier, Docker, YAML, Even Better TOML, Vitest, Jest (only if
you use it), Prisma/Kysely helper if you chose that ORM, GitLens, Error Lens, EditorConfig, REST Client
(or Bruno), Kubernetes (stage 5), OpenTelemetry/Thunder Client optional.

## 6. macOS hygiene (protects both the Air and the repo)

1. **Do not keep this repo in an iCloud-synced folder.** `~/Documents` and `~/Desktop` sync by default:
   `node_modules` (100k+ files), `.turbo` cache and Docker volumes will thrash the sync daemon.
   Either move it (`mv ~/Documents/personal/nodejs-path-atlas ~/dev/`) or exclude it:
   `System Settings → Apple ID → iCloud → Drive → Options` or add `.nosync`.
2. Time Machine / Spotlight: exclude `node_modules`, `dist`, `~/Library/Containers/com.docker.docker`.
3. `colima stop` when closing the lid for the day — a running VM is the biggest battery item.
4. When not debugging traces/metrics: `docker compose stop grafana prometheus jaeger` (~300 MB + CPU).

## 7. First-run sequence (the whole thing)

```bash
cd ~/dev/nodejs-path-atlas
corepack enable && corepack prepare pnpm@9.12.0 --activate
pnpm install
cp infra/local/.env.example infra/local/.env
pnpm infra:up
docker compose -f infra/local/docker-compose.yml ps        # postgres/redis/broker healthy
pnpm --filter @atlas/app-atlas-monolith build              # after you write main.ts
PORT=3000 node apps/atlas-monolith/dist/main.js
curl -i localhost:3000/health/live
```

## 8. No-Docker path (works up to stage 3)

```bash
brew install postgresql@17 redis
brew services start postgresql@17 && brew services start redis
createdb atlas && psql -d atlas -c 'select version()'
# then point env at the real default ports:
#   ATLAS_DB_URL=postgres://$(whoami)@localhost:5432/atlas
#   REDIS_URL=redis://localhost:6379
```
Skip broker/observability until stage 4–5; everything else in the curriculum still works.

## 9. Linux / Windows notes

- **Linux:** Docker Engine + compose plugin natively; add your user to the `docker` group; no VM, RAM
  usage is lower (≈ 400 MB idle). `host.docker.internal` needs
  `extra_hosts: ["host.docker.internal:host-gateway"]` (already set in the nginx service).
- **Windows:** use **WSL2** and keep the repo *inside* the Linux filesystem (`~/project`), not on
  `/mnt/c` — cross-filesystem I/O is the usual cause of "pnpm install takes 20 minutes".
  Docker Desktop with WSL2 backend, or `docker` inside the WSL distro.

## 10. Setup self-check (run before you blame the code)

```bash
node -v                       # 20.x or 22.x, not 26/nightly
pnpm -v                       # 9.x
docker ps | wc -l             # 9 lines = daemon ok + 8 containers
docker compose -f infra/local/docker-compose.yml ps | grep -c healthy   # 3 (postgres, redis, broker)
psql "postgres://[REDACTED:Database credentials]@localhost:5433/atlas" -c 'select 1'        # needs libpq client
curl -s localhost:16686 >/dev/null && echo jaeger-ok
curl -s localhost:3001 >/dev/null && echo grafana-ok
df -h | awk '/\/$/{print "free:", $4}'
```
All pass → any remaining problem is code, not environment. That distinction saves hours every week.