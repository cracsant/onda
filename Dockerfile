# syntax=docker/dockerfile:1

# Stage 1: Build production bundle
FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY index.html tsconfig.json vite.config.ts ./
COPY src ./src
COPY public ./public

RUN npm run build

# Stage 2: Minimal Nginx runtime serving 100% local zero-CDN static assets
FROM nginx:1.27-alpine AS runtime

LABEL org.opencontainers.image.title="ONDA OS // 2003 — TRV Edition" \
      org.opencontainers.image.description="Interactive Windows Vista Aero x Symbian Nokia x Source Engine fan OS & archive for ONDA ANDAR (zero CDN)" \
      org.opencontainers.image.source="https://github.com/cracsant/onda" \
      org.opencontainers.image.url="https://github.com/cracsant/onda"

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]
