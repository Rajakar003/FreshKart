# Database Documentation

## Overview

PostgreSQL database managed by Prisma ORM.

## Connection

- **URL Format**: `postgresql://USER:PASSWORD@HOST:PORT/DATABASE`
- **Environment Variable**: `DATABASE_URL`
- **Pool Size**: Configure based on application needs
- **SSL**: Required in production

## Prisma Schema Location
`apps/backend/prisma/schema.prisma`

## Data Models

### User Model
```prisma
model User {
  id        String   @id @default(uuid())
  name      String
  email     String   @unique
  password  String
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## Migrations

### Creating Migrations
```bash
pnpm db:migrate dev --name descriptive_name
```

### Deploying Migrations
```bash
pnpm db:migrate deploy
```

### Resetting Database (Development)
```bash
pnpm db:migrate reset
```

## Seeding
- Located at: `apps/backend/prisma/seed.ts`
- Run with: `pnpm db:seed`

## Indexing Strategy

### Default Indexes (Prisma)
- Primary key (UUID) - automatically indexed
- Unique fields (email) - automatically indexed

### Additional Indexes
- Add in schema with `@@index([fieldName])`
- Use for frequently queried fields
- Consider composite indexes for multi-field queries

## Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Model | PascalCase | User, OrderItem |
| Field | camelCase | firstName, createdAt |
| Relation | camelCase | user, orderItems |

## Access Patterns

All database access through Prisma Service:
- Use `select` for partial data
- Use `include` for relations
- Use `take`/`skip` for pagination
- Use `cursor` for efficient pagination
- Use transactions for multi-step operations

## Development Workflow

1. Modify `schema.prisma`
2. Run `pnpm db:migrate dev`
3. Update Prisma Service or Repositories
4. Update DTOs if schema changes
5. Update type definitions in shared package
6. Run seeds if needed for test data