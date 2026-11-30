# Baut web (Vite) und api (Fastify) aus dem Monorepo und liefert beides in
# einem Container: nginx auf Port 80 serviert die SPA und reicht /api an den
# lokalen Node-Prozess weiter (127.0.0.1:3001).

FROM node:20-bookworm-slim AS build-web
WORKDIR /app
COPY shared/ shared/
COPY web/package.json web/package-lock.json web/
RUN cd web && npm ci
COPY web/ web/
RUN cd web && npm run build

FROM node:20-bookworm-slim AS build-api
RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 make g++ \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY shared/ shared/
COPY api/package.json api/package-lock.json api/
RUN cd api && npm ci --omit=dev
COPY api/src api/src

FROM node:20-bookworm-slim
RUN apt-get update \
    && apt-get install -y --no-install-recommends nginx \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY --from=build-api /app/shared ./shared
COPY --from=build-api /app/api ./api
COPY --from=build-web /app/web/dist ./web/dist
COPY deploy/nginx-site.conf /etc/nginx/sites-enabled/default
COPY deploy/start.sh /start.sh
RUN chmod +x /start.sh

ENV HOST=127.0.0.1
ENV PORT=3001
ENV DB_PATH=/data/approxon.db

EXPOSE 80
VOLUME /data

CMD ["/start.sh"]
