# 16 — Environment variables (complete reference)

Every process reads config **once**, at boot, through `libs/platform-config`; it validates the schema and
refuses to start on a bad value. Nowhere else in the code may touch `process.env` (lint-enforced).

Files:
```
infra/local/.env            docker compose only (postgres/redis creds)
apps/<app>/.env             app config, gitignored, generated from .env.example
services/<svc>/.env         service config, gitignored, generated from .env.example
.env.example files          committed — the schema in documentation form
```
All `.env` files are **gitignored**; only `.env.example` is committed. Every value below is a fake
local value: production gets them from a secret manager (docs/07 §3), never from a file in git.

Precedence (last wins): schema defaults → `.env` file → real process env → CLI flags.
That order is what makes CI and containers work without editing files.

---

## 1. Runtime

| Var | Example | Production | Note |
|---|---|---|---|
| `NODE_ENV` | `development` | required | switches log format, error detail |
| `PORT` | `3000` / service `3010–3017` | required | one port per process locally so you can run all of them |
| `HOST` | `0.0.0.0` | required | `127.0.0.1` locally = invisible from Docker |
| `LOG_LEVEL` | `debug` | `info` | `debug` in prod = cost + PII risk |
| `SHUTDOWN_GRACE_MS` | `15000` | required | must be < k8s `terminationGracePeriodSeconds` |
| `COMMIT_SHA` | `local` | injected by CI | appears in logs → maps an error to a build |

## 2. Observability

| Var | Example | Note |
|---|---|---|
| `OTEL_EXPORTER_OTLP_ENDPOINT` | `http://localhost:4318` | collector; app must init OTel **before** Nest |
| `OTEL_SERVICE_NAME` | `atlas-ordering` | the trace service name, keep stable |
| `OTEL_TRACES_SAMPLER` | `parentbased_always_on` | 100 % locally, `parentbased_traceidratio` in prod |
| `OTEL_TRACES_SAMPLER_ARG` | `1.0` | prod ≈ `0.1` + tail sampling for errors/slow |
| `LOG_PRETTY` | `false` | `true` only for humans on a laptop |

## 3. Database (per service, own DB/user)

| Var | Example | Note |
|---|---|---|
| `<SVC>_DB_URL` | `postgres://atlas:atlas@localhost:5433/ordering` | **port 5433** — the compose mapping, not 5432 |
| `<SVC>_DB_POOL_MAX` | `10` | pool × replicas must stay under DB `max_connections` |
| `<SVC>_DB_CONNECT_TIMEOUT_MS` | `2000` | fail fast when the DB is gone |
| `<SVC>_DB_STATEMENT_TIMEOUT_MS` | `5000` | stops a runaway query from holding a connection |
| `<SVC>_DB_LOCK_TIMEOUT_MS` | `3000` | turns deadlock waits into fast, visible errors |
| `<SVC>_DB_SSL` | `false` | `true` in managed cloud DBs |

## 4. Cache / locks

| Var | Example | Note |
|---|---|---|
| `REDIS_URL` | `redis://localhost:6380` | non-default port, same reasoning as the DB |
| `REDIS_KEY_PREFIX` | `atlas:ordering` | prevents two services colliding in one Redis |
| `REDIS_DEFAULT_TTL_SECONDS` | `60` | every cache entry has a TTL, no exceptions |
| `REDIS_TTL_JITTER_RATIO` | `0.2` | ±20 % to prevent stampede at the same second |
| `LOCK_LEASE_MS` | `10000` | lease + fencing token, not "acquired and forgotten" |

## 5. Messaging

| Var | Example | Note |
|---|---|---|
| `BROKER_URL` | `amqp://atlas:atlas@localhost:5672` | UI at :15672 |
| `BROKER_QUEUE_PREFIX` | `atlas.ordering` | namespace per service; never share a queue |
| `BROKER_PREFETCH` | `20` | backpressure knob; unbounded = memory blowup |
| `CONSUMER_MAX_RECEIVES` | `5` | after this → DLQ (poison message) |
| `CONSUMER_CONCURRENCY` | `4` | bounded parallelism, not `Promise.all` over everything |
| `OUTBOX_POLL_INTERVAL_MS` | `1000` | relay cadence; also sets your lag floor |
| `OUTBOX_BATCH_SIZE` | `100` | with `SKIP LOCKED` for multi-replica safety |
| `OUTBOX_MAX_ATTEMPTS` | `10` | then park the row and alert |

## 6. HTTP client & security

| Var | Example | Note |
|---|---|---|
| `HTTP_CLIENT_TIMEOUT_MS` | `2000` | **required** for every outbound call |
| `HTTP_CLIENT_RETRY_MAX` | `3` | retry only retryable classes |
| `HTTP_CLIENT_RETRY_BASE_MS / MAX_MS` | `100 / 2000` | exponential + jitter |
| `CB_FAILURE_THRESHOLD`, `CB_RESET_MS` | `5`, `30000` | circuit breaker state |
| `CORS_ORIGINS` | `http://localhost:5173` | allowlist, never `*` with credentials |
| `BODY_LIMIT_BYTES` | `1048576` | 1 MB; raises = DoS surface |
| `RATE_LIMIT_PER_MINUTE` | `600` | edge is better (nginx/ingress), app is a backstop |
| `HELMET_ENABLED` | `true` | safe headers |

## 7. Auth (never trust the body)

| Var | Example | Note |
|---|---|---|
| `JWT_ISSUER` / `JWT_AUDIENCE` | `https://identity.atlas.local` / `atlas-api` | must be validated, not just decoded |
| `JWT_ACCESS_TTL` | `900` | 15 min; short enough that revocation is rare |
| `JWT_REFRESH_TTL` | `2592000` | 30 days, rotated on use |
| `JWKS_URL` | `…/jwks.json` | key rotation without a deploy; cache it |
| `JWT_CLOCK_TOLERANCE_SEC` | `5` | small, or `exp` becomes meaningless |
| `JWT_PRIVATE_KEY_PATH`, `JWT_KEY_ID` (identity) | `./secrets/jwt-private.pem`, `local-1` | local file; prod = KMS/secret manager |
| `ARGON2_*` (identity) | `19456 / 2 / 1` | memory/time/parallelism; tune with a benchmark |
| `SESSION_LOCKOUT_*` (identity) | `10` attempts / `900` s | brute-force control |

## 8. Idempotency & feature flags

| Var | Example | Note |
|---|---|---|
| `IDEMPOTENCY_TTL_HOURS` | `24` | how long a client may retry the same key |
| `IDEMPOTENCY_IN_PROGRESS_TTL_SEC` | `30` | window where a duplicate gets "in progress" |
| `FEATURE_FLAGS_URL` / `FLAGS_CACHE_TTL_MS` | `…/v1/flags`, `30000` | bounded staleness |
| `FLAGS_FALLBACK_ENABLED` | `false` | when the flag service is down: fail closed |

## 9. Service-specific

| Service | Vars | Why |
|---|---|---|
| identity | `ARGON2_*`, `JWT_*`, `SESSION_LOCKOUT_*`, `INVITATION_TTL_HOURS` | hashing + tokens + lockout |
| tenancy | `DEFAULT_PLAN_CODE`, `TRIAL_DAYS`, `QUOTA_*`, `TENANT_SUSPENSION_GRACE_DAYS` | plans and quota enforcement |
| catalog | `PRODUCT_CACHE_TTL_SECONDS`, `PRICE_CACHE_TTL_SECONDS`, `MAX_PAGE_SIZE` | read-heavy caching, page caps |
| ordering | `MAX_LINES_PER_ORDER`, `MAX_QUANTITY_PER_LINE`, `ORDER_RESERVATION_TTL_MIN`, `RETURN_WINDOW_DAYS` | business limits belong in config so they are auditable |
| payments | `PSP_*`, `CAPTURE_AUTOMATIC`, `RECONCILIATION_*` | provider timeouts + reconciliation window |
| notifications | `SMTP_*`, `MAIL_FROM`, `TEMPLATE_DIR`, `DEDUPE_WINDOW_HOURS`, `RATE_LIMIT_PER_RECIPIENT_PER_HOUR` | MailHog locally (:1025), dedupe + per-recipient limits |
| analytics | `PROJECTION_*`, `ROLLUP_CRON`, `EXPERIMENT_HASH_SALT` | lag budget, deterministic assignment |
| audit | `AUDIT_HASH_ALGO`, `AUDIT_RETENTION_DAYS`, `PII_ENCRYPTION_KEY*`, `ERASURE_TOMBSTONE_ENABLED` | tamper evidence + crypto-shredding |
| api-gateway | `DOWNSTREAM_*_URL`, `GATEWAY_TIMEOUT_MS`, `GATEWAY_RATE_LIMIT_PER_TENANT_PER_MIN` | routing + per-tenant limits |
| bff-web / bff-admin | `CORE_API_BASE_URL`, `BFF_CACHE_TTL_MS`, `BFF_REQUEST_BUDGET_MS`, `AUDIT_ALL_REQUESTS` | composition budget; admin audits everything |
| worker-scheduler | `RELAY_*`, `LEADER_LOCK_*`, `CRON_TZ`, `DLQ_REPLAY_ENABLED` | **singleton** semantics via leader lock |
| cli | `CLI_OUTPUT`, `CLI_CONFIRM_REQUIRED`, `DLQ_REPLAY_DRY_RUN` | machine-readable output, dry-run default |

---

## 10. Local cheat-sheet

```bash
# regenerate every local .env from its example
for f in apps/*/.env.example services/*/.env.example; do cp "$f" "${f%.example}"; done

# verify nothing secret is staged
git status --porcelain | grep -E '\.env$' && echo "STOP: .env staged" || echo "ok: .env ignored"

# start everything
pnpm infra:up
pnpm --filter @atlas/app-atlas-monolith build && PORT=3000 node apps/atlas-monolith/dist/main.js
```

Rules that keep this file honest:
1. A variable that is not in a service's schema must not be read by code — add schema first.
2. No secrets in `.env.example`, ever; the values there are documentation, not credentials.
3. Any new var → update this table in the same PR (docs/14 §9 maintenance rule).
4. Anything read by more than one deployable belongs in `libs/platform-config`, not copy-pasted.
