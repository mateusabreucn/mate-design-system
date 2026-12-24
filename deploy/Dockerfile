# syntax=docker/dockerfile:1
# Static docs site. Build context: repository root.
FROM node:24-slim@sha256:57701ab7c5e907b8a28c043c4ae5dad66156fc2016bc05602f07d688cf2c0202 AS build
ENV CI=1
RUN corepack enable
WORKDIR /repo
COPY . .
RUN pnpm install --frozen-lockfile
RUN pnpm build

FROM caddy:2-alpine@sha256:003a97808e781aa9f7e75cc2f43d34d461099031faf5e20faefb9f61126836f0
# The base image names its own repository here, and the registry refuses an image that claims
# to come from a repository the publisher does not own.
LABEL org.opencontainers.image.source="https://github.com/mateusabreucn/mate-design-system" \
      org.opencontainers.image.title="mate-docs" \
      org.opencontainers.image.description="Mate design system documentation" \
      org.opencontainers.image.url="https://mateds.mateusdev.io" \
      org.opencontainers.image.documentation="https://mateds.mateusdev.io" \
      org.opencontainers.image.vendor="Mateus Abreu" \
      org.opencontainers.image.licenses="MIT"
# The binary may bind low ports by default. It listens on 8080 here, and with every capability
# dropped (compose.yml) the kernel refuses to start a binary that asks for one.
RUN setcap -r /usr/bin/caddy
COPY deploy/web.Caddyfile /etc/caddy/Caddyfile
COPY --from=build /repo/apps/docs/dist /srv
ENV XDG_DATA_HOME=/tmp XDG_CONFIG_HOME=/tmp
USER 65534:65534
EXPOSE 8080
HEALTHCHECK --interval=10s --timeout=3s --start-period=5s --retries=3 \
  CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:8080/"]
