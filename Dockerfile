# syntax=docker/dockerfile:1.7

FROM node:22-slim AS builder
WORKDIR /app

ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Отключаем блокировку postinstall-скриптов (core-js) на всех этапах pnpm
RUN pnpm install --frozen-lockfile --config.strict-dep-builds=false && \
    pnpm add -D @sveltejs/adapter-node --lockfile=false --config.strict-dep-builds=false

COPY . .

ENV BUILD_TARGET=node
RUN pnpm exec svelte-kit sync && \
    pnpm exec vite build && \
    pnpm prune --prod --config.strict-dep-builds=false

FROM node:22-slim AS runner
WORKDIR /app

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000

COPY --from=builder --chown=node:node /app/build ./build
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/package.json ./package.json

USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "build"]
