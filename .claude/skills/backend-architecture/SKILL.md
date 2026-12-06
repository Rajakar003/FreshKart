---
name: backend-architecture
description: Define and maintain NestJS backend architecture with proper module organization, service separation, and API structure.
associated-agent: project-architect
---

# Backend Architecture Skill

## Objective
Create a maintainable, scalable, and testable backend architecture following NestJS best practices.

## Responsibilities
- Define module boundaries and responsibilities
- Establish service layer separation
- Define controller patterns and API structure
- Establish database access patterns through Prisma
- Define error handling and validation strategies
- Maintain architectural consistency

## Principles
1. **Modular Architecture**: Each feature lives in its own module
2. **Separation of Concerns**: Controllers handle HTTP, Services handle business logic, Prisma handles database
3. **Single Responsibility**: Each class has one clear purpose
4. **Dependency Injection**: Use NestJS DI throughout
5. **Testability**: Code should be easily mockable for unit tests

## Module Structure
Each feature module must contain:
```
modules/
  feature-name/
    ├── feature-name.module.ts    # Module definition
    ├── controllers/
    │   └── feature-name.controller.ts
    ├── services/
    │   └── feature-name.service.ts
    ├── dto/
    │   ├── create-feature-name.dto.ts
    │   └── update-feature-name.dto.ts
    └── tests/
        ├── feature-name.controller.spec.ts
        └── feature-name.service.spec.ts
```

## API Architecture
- **Versioning**: All APIs under `/api/v1`
- **Controller Naming**: `[feature].controller.ts`
- **Service Naming**: `[feature].service.ts` 
- **Pattern**: RESTful conventions
- **Response Format**: Standard success/error envelope (see FRONTEND-STANDARDS)

## Database Architecture
- **ORM**: Prisma Client (generated, never modified)
- **Access**: All database queries through dedicated Prisma service
- **Migrations**: Always use `prisma migrate dev` for schema changes
- **Seeding**: Implement `prisma/seed.ts` for development data

## Rules
- Never modify Prisma-generated client code
- Always use DTOs for API input validation
- Services must be injectable and stateless
- Controllers must be thin (delegate to services)
- All database access through Prisma
- Follow consistent naming conventions

## Deliverables
- Architectural decisions documented in docs/decisions/
- Module structure follows conventions
- Service layer implements business logic
- DTOs for all API inputs
- Error handling patterns established

## Verification
- Architecture diagram in docs/architecture.md
- Module follows NestJS conventions
- Services are properly injectable
- DTOs validate all inputs