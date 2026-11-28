# ---- Build: Astro genera el sitio estático en dist/ ----
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# URL pública para el sitemap y los enlaces canónicos (argumento de build en Easypanel).
ARG SITE_URL
ENV SITE_URL=${SITE_URL}
RUN npm run build

# ---- Servir: nginx con los archivos de dist/ ----
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
