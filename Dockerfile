# syntax=docker/dockerfile:1

# =============================================================================
# Stage 1: Build frontend (Vite) & bundle SSR Express server (esbuild)
# Base: Debian 12 (Bookworm) Slim with Node.js 22 LTS
# =============================================================================
FROM node:22-bookworm-slim AS builder

WORKDIR /app

# Install all dependencies (including devDependencies for Vite, Tailwind v4, esbuild)
COPY package.json package-lock.json* ./
RUN npm install --no-audit --no-fund --legacy-peer-deps

# Copy application source
COPY index.html vite.config.ts tsconfig.json server.ts ./
COPY public ./public
COPY src ./src

# Optional build-time environment variable for Coolify
ARG VITE_LEAD_FORM_SLUG=""
ENV VITE_LEAD_FORM_SLUG=${VITE_LEAD_FORM_SLUG}

# Build client assets into /app/dist and bundle Express SSR server into /app/server.mjs
RUN npm run build:prod

# =============================================================================
# Stage 2: Minimal Debian production runtime for Coolify
# =============================================================================
FROM node:22-bookworm-slim AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Install only the minimal runtime server dependencies (express + dotenv)
RUN npm init -y >/dev/null 2>&1 \
    && npm pkg set type=module \
    && npm install --omit=dev --no-audit --no-fund express@^4.21.2 dotenv@^17.2.3 \
    && npm cache clean --force

# Copy built frontend and bundled Express server from builder
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.mjs ./server.mjs

# Run as non-root user provided by the official Debian Node image
RUN chown -R node:node /app
USER node

EXPOSE 3000

# Coolify zero-downtime healthcheck via Node's native fetch (no extra apt packages needed)
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]

CMD ["node", "server.mjs"]
