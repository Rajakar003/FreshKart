
---
name: backend-development
description: Follow consistent backend engineering practices for APIs, database operations, security and business logic.
associated-agent: backend-developer
---

# Backend Development Skill

## Objective
Implement NestJS backend functionality that is secure, testable, and maintainable.

## Skills Used By
- **Backend Developer Agent**: Primary user for this skill
- **Tester Agent**: Consult for testing approaches
- **Project Architect Agent**: Consult for architectural decisions

## Standards

### Architecture
- Follow existing modular architecture
- Use injectable services for business logic
- Use DTOs for all API inputs
- Apply authentication/authorization guards
- Handle all exceptions gracefully

### Input Validation
- Validate all external inputs at controller level
- Use `class-validator` decorators
- Sanitize user-provided data
- Never trust client data

### Database Operations
- All queries through Prisma service
- Use transactions for multi-step operations
- Consider performance implications
- Never expose sensitive database fields

### Error Handling
- Use appropriate HTTP status codes
- Return consistent error format
- Never expose stack traces in production
- Log errors with context

## Database Changes
- Use Prisma migrations for schema changes
- Document migration purpose
- Consider rollback strategy
- Update docs/database.md

## API Standards
- Base URL: `/api/v1`
- Success format: `{ success: true, message, data }`
- Error format: `{ success: false, message, errors }`
- Document all endpoints with Swagger

## Testing Requirements
- Unit tests for all services (100% coverage)
- Integration tests for controllers
- Negative scenario testing
- Authorization testing
- DTO validation testing

## Rules
- Never modify Prisma-generated client
- All inputs must be validated
- Passwords must be hashed
- Secrets never in logs or responses
- Maintain backward compatibility
- Follow NestJS conventions

## Deliverables
- Implemented backend functionality
- API documentation (Swagger)
- Database migrations
- Tests passing
- Error handling implemented
- Security considerations addressed
