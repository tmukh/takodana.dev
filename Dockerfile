# syntax=docker/dockerfile:1

# Build: Next.js static export into /app/out. Base images pinned by digest.
FROM node:24.12-alpine@sha256:c921b97d4b74f51744057454b306b418cf693865e73b8100559189605f6955b8 AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# Serve: nginx without root (UID 101, listens on 8080), nothing but static files. The official image,
# because it gets security releases sooner than nginxinc/nginx-unprivileged; the sed makes the same
# changes that image does: no "user" line, and the pid and temp files in /tmp.
FROM nginx:1.30-alpine-slim@sha256:2192246648c6f5e77d39051cc572201eca0eb006a4bad0347eeab4768415b682
# Security updates of the Alpine packages that came out after the image was built.
RUN apk upgrade --no-cache
RUN sed -i -e '/^user /d' \
      -e 's,^pid .*,pid /tmp/nginx.pid;,' \
      -e 's,^http {,&\n    client_body_temp_path /tmp/client_temp;\n    proxy_temp_path /tmp/proxy_temp;\n    fastcgi_temp_path /tmp/fastcgi_temp;\n    uwsgi_temp_path /tmp/uwsgi_temp;\n    scgi_temp_path /tmp/scgi_temp;,' \
      /etc/nginx/nginx.conf
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
USER 101
EXPOSE 8080
