# syntax=docker/dockerfile:1

# ---------------------------------------------------------------------------
# Build stage: pnpm 12 + Nuxt static generation
# Keep PNPM_VERSION in sync with "packageManager" in package.json.
# ---------------------------------------------------------------------------
ARG NODE_VERSION=26
ARG PNPM_VERSION=12.15.0

FROM node:${NODE_VERSION}-bookworm-slim AS build

RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates python3 make g++ \
 && rm -rf /var/lib/apt/lists/*

ENV PNPM_HOME=/pnpm
ENV PATH="${PNPM_HOME}:${PATH}"

RUN npm install --global "pnpm@${PNPM_VERSION}" \
 && pnpm --version

WORKDIR /app

# Sources first: postinstall (`nuxt prepare`) and native module builds
# (better-sqlite3, sharp, esbuild) need the full tree. The pnpm store cache
# keeps repeated installs cheap.
COPY . .

RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile --prefer-offline --reporter=append-only

RUN pnpm run generate

# ---------------------------------------------------------------------------
# Runtime stage: nginx serving the prerendered site
# ---------------------------------------------------------------------------
FROM nginx:stable-alpine AS runtime

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/.output/public /usr/share/nginx/html

EXPOSE 80

# Real GET with the body discarded (not --spider), so it proves nginx serves
# the prerendered index.html rather than just answering a HEAD request.
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --output-document=- http://127.0.0.1/ >/dev/null || exit 1

CMD ["nginx", "-g", "daemon off;"]
