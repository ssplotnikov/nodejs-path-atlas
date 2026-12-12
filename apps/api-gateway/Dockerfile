# Build from repo root: docker build -f apps/api-gateway/Dockerfile .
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
RUN pnpm --filter @atlas/app-api-gateway... build

FROM gcr.io/distroless/nodejs20-debian12 AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /repo/node_modules ./node_modules
COPY --from=build /repo/apps/api-gateway/dist ./dist
USER 1000:1000
EXPOSE 3000
CMD ["dist/main.js"]
