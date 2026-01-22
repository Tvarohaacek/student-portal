# Multi-stage build pro optimalizaci velikosti image

# Stage 1: Build
FROM node:18-alpine AS builder

WORKDIR /app

# Kopírování package files
COPY package*.json ./

# Instalace dependencies
RUN npm ci --only=production && \
    npm cache clean --force

# Kopírování zdrojového kódu
COPY . .

# Build TypeScript do JavaScript
RUN npm run build

# Stage 2: Production
FROM node:18-alpine

# Instalace curl pro healthcheck
RUN apk add --no-cache curl

WORKDIR /app

# Kopírování package files a production dependencies
COPY package*.json ./
RUN npm ci --only=production && \
    npm cache clean --force

# Kopírování zkompilovaného kódu z builder stage
COPY --from=builder /app/dist ./dist

# Vytvoření non-root uživatele pro bezpečnost
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

USER nodejs

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD curl -f http://localhost:3000/health || exit 1

# Spuštění aplikace
CMD ["node", "dist/app.js"]