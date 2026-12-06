---
name: api-documentation
description: Document REST API endpoints, request/response formats, status codes, and error handling.
associated-agent: project-architect
---

# API Documentation Skill

## Objective
Create comprehensive, accurate, and up-to-date API documentation for all backend endpoints.

## Skills Used By
- **Project Architect Agent**: Define API contracts
- **Backend Developer Agent**: Implement and document
- **Frontend Developer Agent**: Consume API docs for integration

## Standards

### Endpoint Format
```
GET    /api/v1/resources     # List
GET    /api/v1/resources/:id # Get one
POST   /api/v1/resources     # Create
PATCH  /api/v1/resources/:id # Update
DELETE /api/v1/resources/:id # Delete
```

### Swagger Documentation
Use decorators on all controllers:
```typescript
@ApiTags('Users')
@Controller('users')
export class UserController {
  @Get()
  @ApiOkResponse({
    description: 'List of users',
    type: [UserResponseDto],
  })
  @ApiBearerAuth()
  findAll(): Promise<UserResponseDto[]> { ... }

  @Get(':id')
  @ApiOkResponse({
    description: 'User details',
    type: UserResponseDto,
  })
  @ApiNotFoundResponse({ description: 'User not found' })
  @ApiBearerAuth()
  findOne(@Param('id', ParseUUIDPipe) id: string) { ... }
}
```

### Request DTOs
```typescript
export class CreateUserDto {
  @ApiProperty({ example: 'John Doe' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'john@example.com' })
  @IsEmail()
  email: string;
}
```

### Response DTOs
```typescript
export class UserResponseDto {
  @ApiProperty({ example: 'user-uuid' })
  id: string;

  @ApiProperty({ example: 'John Doe' })
  name: string;

  @ApiProperty({ example: 'john@example.com' })
  email: string;

  @ApiProperty({ example: true })
  isActive: boolean;

  @ApiProperty({ example: '2024-01-01T00:00:00Z' })
  createdAt: Date;
}
```

### Response Format
**Success:**
```json
{
  "success": true,
  "message": "Request successful",
  "data": { /* response data */ }
}
```

**Error:**
```json
{
  "success": false,
  "message": "Request failed",
  "errors": [
    {
      "field": "fieldName",
      "message": "Error description"
    }
  ]
}
```

## Documentation Structure

### docs/api-documentation.md Content
1. **Overview** - Purpose, base URL, versioning
2. **Authentication** - How to obtain and use tokens
3. **Endpoints** - List each with:
   - Method and path
   - Description
   - Request parameters
   - Request body schema
   - Response schema
   - Error responses
   - Example requests/responses
4. **Errors** - Common error codes and meanings
5. **Rate Limiting** - Limits and headers
6. **Changelog** - Breaking changes and deprecation

## Rules
- Document EVERY endpoint
- Use Swagger decorators for auto-generated docs
- Keep docs in sync with implementation
- Update docs when API changes
- Include examples for complex endpoints

## Deliverables
- Swagger documentation accessible at `/api/docs`
- docs/api-documentation.md comprehensive reference
- Endpoint specifications for frontend consumption