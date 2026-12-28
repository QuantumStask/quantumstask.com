# The static site behind a small Caddy. The site is built on the platform of the machine that
# builds, and the last stage has no RUN, so building for the VPS needs no emulation.

FROM --platform=$BUILDPLATFORM node:24-bookworm-slim AS site
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
# The same version as "packageManager" in package.json.
RUN npm install --global pnpm@12.29.0
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM caddy:2-alpine
COPY infra/Caddyfile /etc/caddy/Caddyfile
COPY --from=site /app/out /srv
USER nobody
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --start-interval=1s --retries=3 \
    CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:8080/"]
