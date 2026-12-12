# infra/docker/service.Dockerfile.tpl
# Reference Dockerfile for any app/service. Copy to <pkg>/Dockerfile and replace ATLAS_PKG.
# Build from the REPO ROOT:  docker build -f services/ordering/Dockerfile .

# ---------- deps ----------
FROM node:20-alpine AS deps
WORKDIR /repo
RUN corepack enable
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY tooling ./tooling
COPY libs ./libs
COPY apps ./apps
COPY services ./services
RUN pnpm install --frozen-lockfile

# ---------- build ----------
FROM deps AS build
COPY . .
RUN pnpm --filter ATLAS_PKG... build

# ---------- runtime ----------
FROM gcr.io/distroless/nodejs20-debian12 AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /repo/node_modules ./node_modules
COPY --from=build /repo/services/ATLAS_PKG/dist ./dist
COPY --from=build /repo/services/ATLAS_PKG/package.json ./package.json
USER 1000:1000
EXPOSE 3000
# main.ts must handle SIGTERM (drain) and print nothing secret.
CMD ["dist/main.js"]

# TODO(you, stage 1): build it, then verify: non-root, no dev deps, image < 200MB, starts in < 2s,
# responds /health/live, and drains cleanly on docker stop.
