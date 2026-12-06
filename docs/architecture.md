# Architecture Documentation

## Overview

Full-stack monorepo architecture using NestJS backend, React frontend, and PostgreSQL database via Prisma ORM.

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Layer                           │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │  Browser    │  │  Mobile App │  │  Desktop    │         │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘         │
├────────┴───────────────┴───────────────┴────────┴─────────┤
│                    API Gateway Layer                       │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────┐ │
│  │              NestJS Application                        │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌─────────────┐ │ │
│  │  │ Auth Module  │  │ User Module  │  │ Health Mdl  │ │ │
│  │  │              │  │              │  │             │ │ │
│  │  │ Controller   │  │ Controller   │  │ Controller  │ │ │
│  │  │ Service      │  │ Service      │  │ Service     │ │ │
│  │  │ DTOs         │  │ DTOs         │  │ DTOs        │ │ │
│  │  └──────────────┘  └──────────────┘  └─────────────┘ │ │
│  └─────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│                    Data Access Layer                        │
├─────────────────────────────────────────────────────────────┤
│                    ┌─────────────────┐                     │
│                    │  Prisma Client   │                     │
│                    └────────┬────────┘                     │
├─────────────────────────────┴─────────────────────────────┤
│                        Database Layer                        │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                    PostgreSQL                           │ │
│  │  Tables: users, auth_sessions, etc.                    │ │
│  └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## Module Architecture

### Backend (NestJS)

#### Module Structure
```
src/
├── common/              # Shared utilities
│   ├── guards/        # Auth/Role guards
│   ├── interceptors/  # Logging, transformation
│   ├── pipes/         # Validation, parsing
│   └── decorators/    # Custom decorators
├── config/             # Environment configuration
├── database/           # Prisma service
├── modules/            # Feature modules
│   ├── auth/           # Authentication module
│   ├── users/          # Users module
│   └── health/         # Health check module
├── app.module.ts       # Root module
└── main.ts             # Bootstrap file
```

#### Module Components
Each module contains:
- `module.ts` - NestJS module definition
- `controller.ts` - HTTP endpoints
- `service.ts` - Business logic
- `dto/` - Data transfer objects
- `tests/` - Unit tests

### Frontend (React)

#### Feature Structure
```
src/
├── assets/            # Images, fonts
├── components/        # Reusable UI components
├── features/          # Feature-specific components
│   ├── auth/          # Login, register, auth UI
│   └── users/         # User management UI
├── hooks/             # Custom React hooks
├── layouts/           # Page layouts
├── lib/               # Third-party library wrappers
├── pages/             # Route-level components
├── routes/            # React Router configuration
├── services/          # API client services
├── types/             # TypeScript type definitions
├── utils/             # Helper functions
├── App.tsx            # Root component
└── main.tsx           # Bootstrap file
```

## Data Flow

### Request Flow
```
Client Request
    ↓
React Router / API Call
    ↓
NestJS Controller
    ↓
Validation Pipe
    ↓
Service Method
    ↓
Prisma Service
    ↓
PostgreSQL
    ↓
Response
    ↓
NestJS Interceptor (Transform)
    ↓
Client (React)
```

### State Management Flow
```
Component Mount
    ↓
TanStack Query Hook
    ↓
API Service
    ↓
Backend API
    ↓
Prisma Query
    ↓
Response
    ↓
Query Cache
    ↓
Component Render
```

## API Architecture

### Versioning
- Base URL: `/api/v1`
- Enable in main.ts with `@ApiVersion` decorator

### Endpoint Categories
- **Public**: Health, public docs
- **Authenticated**: User data, protected resources
- **Admin**: Admin-only operations

### Response Format
```json
// Success
{
  "success": true,
  "message": "Request successful",
  "data": { /* response data */ }
}

// Error
{
  "success": false,
  "message": "Request failed",
  "errors": [
    { "field": "fieldName", "message": "Error description" }
  ]
}
```

## Database Architecture

### Prisma Schema
Location: `apps/backend/prisma/schema.prisma`

### Model Patterns
```prisma
model User {
  id        String   @id @default(uuid())
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  // ... fields
}
```

### Relations
- One-to-one: `@relation(fields: [...], references: [...])`
- One-to-many: Foreign key in "many" side
- Many-to-many: Implicit relation table

## Shared Package

Location: `packages/shared/`

### Contents
```
shared/
├── types/           # Shared TypeScript types
├── interfaces/      # API interfaces
├── enums/          # Shared enums
├── constants/       # Shared constants
└── utils/          # Frontend-safe utilities
```

### Usage
```typescript
// Import in frontend
import { User } from '@grocery/shared/types';

// Import in backend
import { UserRole } from '@grocery/shared/enums';
```

### Constraints
- Pure TypeScript only (no Node.js APIs)
- No Prisma models
- No database logic
- Frontend-safe functions

## Deployment Architecture

### Development
```
┌─────────────┐
│  Localhost  │
├─────────────┤
│  pnpm dev   │
│  - backend  │
│  - frontend │
└─────────────┘
```

### Production
```
┌──────────────────────────────────┐
│  Load Balancer (HTTPS)          │
├──────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐│
│  │  Frontend   │  │  Frontend   ││
│  │   CDN       │  │   CDN       ││
│  └──────┬──────┘  └──────┬──────┘│
│         │                │       │
│  ┌──────▼────────────────▼─────┐ │
│  │        API Gateway         │ │
│  ├───────────────────────────┤ │
│  │    NestJS Backend (Cluster) │ │
│  ├───────────────────────────┤ │
│  │    PostgreSQL (Managed)     │ │
│  └───────────────────────────┘ │
└──────────────────────────────────┘
```

## Security Boundaries

### Data Zones
1. **Public Zone**: No authentication required
2. **Authenticated Zone**: Valid JWT required
3. **Admin Zone**: Admin role required

### Secrets Management
- Backend: Environment variables only
- Never in code, config, or client-side
- Validated at startup

## Architectural Decisions

See `docs/decisions/` for ADRs documenting major decisions.