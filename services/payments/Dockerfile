# Build from repo root: docker build -f services/payments/Dockerfile .
# See infra/docker/service.Dockerfile.tpl for the explained reference version.
FROM node:20-alpine AS deps
WORKDIR /repo
RUN corepack enable
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY tooling ./tooling
COPY libs ./libs
COPY apps ./apps
COPY services ./services
RUN pnpm install --frozen-lockfile

FROM deps AS build
COPY . .
RUN pnpm --filter @atlas/service-payments... build

FROM gcr.io/distroless/nodejs20-debian12 AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /repo/node_modules ./node_modules
COPY --from=build /repo/services/payments/dist ./dist
COPY --from=build /repo/services/payments/package.json ./package.json
USER 1000:1000
EXPOSE 3000
CMD ["dist/main.js"]
