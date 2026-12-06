---
name: nestjs-development
description: Develop NestJS applications following best practices for modules, controllers, services, guards, interceptors, pipes, and dependency injection.
associated-agent: backend-developer
---

# NestJS Development Skill

## Standards

### Module Organization
- Every feature in its own module (`apps/backend/src/modules/feature-name/`)
- Import shared modules (ConfigModule, DatabaseModule) as needed
- Export services that other modules need
- Keep modules focused on single domain

### Controllers
- Use decorators: `@Controller('resource')`, `@Get()`, `@Post()`, `@Patch()`, `@Delete()`
- Use parameter decorators: `@Param()`, `@Query()`, `@Body()`
- Return DTOs or entities, not raw database objects
- Handle HTTP exceptions properly

### Services
- Mark with `@Injectable()`
- Contain all business logic
- Inject Prisma service for database access
- Use transactions for multi-step operations
- Return typed results

### DTOs
- Use `class-validator` decorators: `@IsString()`, `@IsEmail()`, `@IsOptional()`, etc.
- Use `class-transformer` for transformation: `@Transform()`, `@Type()`
- Separate Create and Update DTOs
- Export from module for testing

### Guards
- Implement `CanActivate` interface
- Use for authentication/authorization
- Apply at controller or method level
- Return boolean or throw HttpException

### Interceptors
- Implement `NestInterceptor`
- Use for logging, response transformation, caching
- Apply globally or per-controller

### Pipes
- Use built-in `ValidationPipe` globally
- Create custom pipes for specific transformations
- Apply at parameter or method level

### Exception Filters
- Implement `ExceptionFilter`
- Catch specific exception types
- Return consistent error response format

## Configuration
- Use `ConfigModule` for environment variables
- Define config interfaces in `config/` folder
- Validate required env vars at startup

## API Versioning
- Enable `ApiVersioning` in main.ts
- Use `@Controller({ path: 'resource', version: '1' })`
- Default version: '1'

## Swagger Documentation
- Use `@ApiTags()`, `@ApiOperation()`, `@ApiResponse()`
- Document all DTOs with `@ApiProperty()`
- Enable at `/api/docs`

## CORS
- Configure in main.ts
- Restrict to frontend origin
- Allow credentials if needed

## Rules
- Follow NestJS style guide
- Use strict TypeScript
- Never bypass ValidationPipe
- Services must not import controllers
- Prisma only in services, not controllers

## Deliverables
- NestJS modules following conventions
- Validated DTOs
- Documented APIs
- Proper error handling
- Configured middleware/guards/interceptors

## Verification
- `pnpm build` passes
- `pnpm lint` passes
- Swagger accessible at `/api/docs`
- All endpoints documented