# Multi-stage build pro optimalizaci

# Stage 1: Build
FROM node:18-alpine AS builder

WORKDIR /app

# Kopírování package files
COPY package*.json ./

# Instalace dependencies
RUN npm ci

# Kopírování zdrojového kódu
COPY . .

# Build aplikace
RUN npm run build

# Stage 2: Production s nginx
FROM nginx:alpine

# Kopírování build souborů
COPY --from=builder /app/dist /usr/share/nginx/html

# Kopírování nginx konfigurace
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port
EXPOSE 80

# Spuštění nginx
CMD ["nginx", "-g", "daemon off;"]