# Build the downloadable archives with standard Node/Python tools.
FROM node:22-alpine AS build
RUN apk add --no-cache python3
WORKDIR /app
COPY . .
RUN node scripts/package-downloads.mjs
RUN node scripts/validate.mjs --require-downloads

# The running application is static: no Node service or database is needed.
FROM nginx:stable-alpine
COPY --from=build /app/dist/ /usr/share/nginx/html/
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=4s --start-period=10s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/healthz || exit 1
CMD ["nginx", "-g", "daemon off;"]
