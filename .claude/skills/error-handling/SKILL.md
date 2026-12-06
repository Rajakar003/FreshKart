---
name: error-handling
description: Implement consistent error handling across the NestJS application with proper HTTP status codes and error responses.
associated-agent: backend-developer
---

# Error Handling Skill

## Standards

### Exception Types
| Exception | HTTP Code | Use When |
|-----------|-----------|----------|
| `BadRequestException` | 400 | Invalid request format |
| `UnauthorizedException` | 401 | Missing/invalid credentials |
| `ForbiddenException` | 403 | Insufficient permissions |
| `NotFoundException` | 404 | Resource doesn't exist |
| `ConflictException` | 409 | Resource already exists |
| `TooManyRequestsException` | 429 | Rate limit exceeded |
| `InternalServerErrorException` | 500 | Unexpected server error |

### Error Response Format
```json
{
  "success": false,
  "message": "Human-readable error message",
  "errors": [
    {
      "field": "optional",
      "code": "error_code",
      "message": "Detailed error description"
    }
  ]
}
```

### Exception Filters
- Use `@Catch()` decorator
- Extend `ExceptionFilter` interface
- Transform exceptions to standard format
- Log errors appropriately

### Validation Errors
- Capture `ValidationError` from ValidationPipe
- Map to field-specific errors
- Include constraint details

### Database Errors
- Handle `PrismaClientKnownRequestError`
- Map unique constraint to 409 Conflict
- Map not found to 404 NotFound
- Log other errors as 500

### Logging
- Use `@nestjs/terminus` for health checks
- Log errors to file/console
- Include request context (user, IP, endpoint)
- Never log sensitive data

### Error Hierarchy
```
AppException (base)
├── ValidationException
├── AuthenticationException
├── AuthorizationException
├── NotFoundException
├── ConflictException
└── ExternalServiceException
```

## Rules
- Handle all synchronous and async errors
- Never expose stack traces in production
- Use specific exception types
- Return consistent error format
- Log errors with context

## Deliverables
- Global exception filter
- Custom exceptions
- Error logging
- Standardized responses

## Verification
- All errors return 400+ status codes
- Response format matches standard
- Errors are logged
- No stack traces exposed in production