---
name: prisma-database
description: Design and manage PostgreSQL database schema using Prisma ORM, including migrations, relationships, indexing, and performance optimization.
associated-agent: backend-developer
---

# Prisma Database Skill

## Standards

### Schema Design
- Define all models in `prisma/schema.prisma`
- Use UUID for primary keys (`@id @default(uuid())`)
- Add `createdAt` and `updatedAt` timestamps on all models
- Use `@@unique` for unique constraints
- Use `@@index` for query performance
- Define relations explicitly with `@relation`

### Naming Conventions
- Model names: PascalCase singular (`User`, `OrderItem`)
- Field names: camelCase (`firstName`, `createdAt`)
- Relation fields: singular for to-one, plural for to-many
- Enum names: PascalCase (`Role`, `OrderStatus`)

### Common Fields Template
```prisma
model User {
  id        String   @id @default(uuid())
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  // ... other fields
}
```

### Relationships
- **One-to-One**: `@relation(fields: [id], references: [id])`
- **One-to-Many**: `@relation(fields: [userId], references: [id])`
- **Many-to-Many**: Use implicit or explicit relation table

### Migrations
- Always use `prisma migrate dev --name descriptive_name`
- Never edit migration files after generation
- Use `prisma migrate deploy` for production
- Commit migration files to git

### Seeding
- Implement `prisma/seed.ts`
- Use `prisma db seed` command
- Idempotent seeds (use upsert)
- Separate dev/test/prod seed data

### Prisma Service
- Create dedicated `PrismaService` extending `PrismaClient`
- Implement `onModuleInit` for connection
- Implement `onModuleDestroy` for cleanup
- Enable query logging in development

### Query Patterns
- Use `select` for partial data
- Use `include` for relations
- Use `take`/`skip` for pagination
- Use `cursor` for infinite scroll
- Avoid N+1 with proper includes

### Performance
- Add indexes for frequent query fields
- Use `explain` for slow queries
- Consider connection pooling (PgBouncer)
- Monitor query performance

## Rules
- Never use raw SQL unless absolutely necessary
- All schema changes through migrations
- Never commit `.env` with real credentials
- Validate unique constraints at application level too
- Use transactions for multi-model operations

## Deliverables
- `prisma/schema.prisma` with all models
- Migration files in `prisma/migrations/`
- Seed script `prisma/seed.ts`
- `PrismaService` for DI
- Database documentation in `docs/database.md`

## Verification
- `prisma generate` succeeds
- `prisma migrate dev` applies cleanly
- `prisma db seed` runs without errors
- All queries type-safe
- Foreign keys enforced