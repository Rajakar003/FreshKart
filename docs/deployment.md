# Deployment Guide

## Overview

Production deployment strategy for the full-stack application.

## Architecture

### Components
- **Frontend**: Static build served via CDN
- **Backend**: Containerized NestJS application
- **Database**: PostgreSQL managed instance

### Environment Flow
```
Development → Staging → Production
```

## Container Strategy

### Dockerfile (Backend)
```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm i -g pnpm && pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

# Production stage
FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
USER node
CMD ["node", "dist/main"]
```

### Dockerfile (Frontend)
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm i -g pnpm && pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
```

### Docker Compose (Development)
```yaml
version: '3.9'
services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: app_db
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    build: ./apps/backend
    environment:
      - DATABASE_URL=postgresql://postgres:password@postgres:5432/app_db
    ports:
      - "3000:3000"
    depends_on:
      - postgres

  frontend:
    build: ./apps/frontend
    ports:
      - "5173:80"

volumes:
  postgres_data:
```

## Environment Configuration

### Production Environment Variables
```env
# Backend
NODE_ENV=production
PORT=3000
DATABASE_URL=postgresql://user:pass@db:5432/app_db
JWT_SECRET=<strong_secret_min_32_chars>
FRONTEND_URL=https://app.yourdomain.com

# Frontend
VITE_API_BASE_URL=https://api.yourdomain.com/api/v1
```

## CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm i -g pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm build
      - run: pnpm test --coverage

  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - deploy step with your provider
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `JWT_SECRET` | Yes | Secret for JWT signing |
| `FRONTEND_URL` | Yes | Frontend URL for CORS |
| `NODE_ENV` | Yes | Environment (production) |

## Database Migration Strategy

### Production Migration
```bash
# Generate Prisma client
pnpm db:generate

# Run migrations
pnpm db:migrate deploy

# Seed (if needed)
pnpm db:seed
```

### Rollback Plan
- Keep last 2 migration sets
- Test rollback in staging
- Database backups before migration

## Monitoring

### Health Checks
- Endpoint: `GET /api/v1/health`
- Returns: `{ success: true, message: "OK" }`

### Metrics
- Response times
- Error rates
- Database connection health
- Memory/CPU usage

### Logging
- Structured JSON logs
- Include request ID for tracing
- Log levels: error, warn, log, debug

## Scaling

### Horizontal Scaling
- Multiple backend instances behind load balancer
- Sticky sessions for WebSocket (if needed)
- Database connection pooling

### Vertical Scaling
- Increase container resources
- Scale database instance

### CDN for Static Assets
- Frontend build artifacts
- Enable compression (gzip, brotli)
- Set proper cache headers

## Rollback Strategy

1. Keep previous deployment artifact
2. Canary deployment to subset of users
3. One-click rollback to previous version
4. Database migration reversal possible

## Production Checklist

- [ ] Environment variables set
- [ ] Database migrations applied
- [ ] SSL certificate configured
- [ ] Domain DNS configured
- [ ] Environment-specific config
- [ ] Monitoring enabled
- [ ] Backups configured
- [ ] Rate limiting active
- [ ] Security headers set