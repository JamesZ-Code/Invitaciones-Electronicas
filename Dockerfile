# ---------- Etapa 1: compilar el sitio ----------
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
ARG SITE_URL=""
ENV SITE_URL=${SITE_URL}
RUN npm run build

# ---------- Etapa 2: servir con Caddy (HTTPS automático) ----------
FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv

EXPOSE 80 443
