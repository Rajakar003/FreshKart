---
name: api-development
description: Develop REST APIs following standardized patterns, including endpoints, request/response formats, status codes, and error handling.
associated-agent: backend-developer
---

# API Development Skill

## Standards

### Base URL
- All APIs: `/api/v1`
- Enable versioning in main.ts

### Endpoint Patterns
| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/v1/resource` | List resources |
| GET | `/api/v1/resource/:id` | Get single resource |
| POST | `/api/v1/resource` | Create resource |
| PATCH | `/api/v1/resource/:id` | Update resource |
| DELETE | `/api/v1/resource/:id` | Delete resource |

### Success Response Format
```json
{
  "success": true,
  "message": "Request successful",
  "data": { /* response data */ }
}
```

### Error Response Format
```json
{
  "success": false,
  "message": "Request failed",
  "errors": [
    {
      "field": "fieldName",
      "message": "Validation error message"
    }
  ]
}
```

### HTTP Status Codes
- `200 OK` - Successful GET, PATCH
- `201 Created` - Successful POST
- `204 No Content` - Successful DELETE
- `400 Bad Request` - Validation error
- `401 Unauthorized` - Authentication required
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource doesn't exist
- `500 Internal Server Error` - Server error

### Request Validation
- Use `ValidationPipe` globally
- Use `@Body()` with DTO
- All validation errors returned in `errors` array
- Use `class-validator` decorators

### Pagination
- Query params: `?page=1&limit=10`
- Response includes:
  - `data`: array of items
  - `total`: total count
  - `page`: current page
  - `limit`: items per page
  - `totalPages`: total pages

### Response Transformation
- Use `@UseInterceptors()` for mapping
- Transform dates to ISO strings
- Remove sensitive fields (passwords, etc.)
- Add computed fields if needed

## Security
- Validate all inputs at controller level
- Sanitize user input
- Use parameterized queries (Prisma handles this)
- Never expose internal IDs (use UUIDs)
- Rate limiting implementation

## Documentation
- Use Swagger decorators
- Document all endpoints
- Include example requests/responses
- List possible error responses

## Rules
- Apply API versioning to all endpoints
- Use consistent naming conventions
- Validate all inputs
- Handle errors gracefully
- Document with Swagger
- Follow REST principles

## Deliverables
- Controllers following patterns
- DTOs for all requests
- Service layer implementation
- Swagger documentation
- Error handling
- Unit tests

## Verification
- All endpoints documented in Swagger
- All responses follow format
- All errors handled properly
- Tests pass