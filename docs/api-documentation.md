# API Documentation

## Overview

REST API documentation for the Grocery application backend.

## Base URL

```
Production: https://api.yourdomain.com/api/v1
Development: http://localhost:3000/api/v1
```

## Authentication

### Login
```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "Authentication successful",
  "data": {
    "accessToken": "jwt.token.here",
    "refreshToken": "refresh.token.here",
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
}
```

### Token Usage
Include JWT in Authorization header:
```http
Authorization: Bearer <access_token>
```

### Refresh Token
```http
POST /api/v1/auth/refresh
Content-Type: application/json

{
  "refreshToken": "refresh.token.here"
}

Response:
{
  "success": true,
  "message": "Token refreshed",
  "data": {
    "accessToken": "new.jwt.token",
    "refreshToken": "new.refresh.token"
  }
}
```

### Logout
```http
POST /api/v1/auth/logout
Authorization: Bearer <token>
```

## Endpoints

### Health Check

#### GET /api/v1/health
Check API health status.

**Authentication**: Not required

**Response**:
```json
{
  "success": true,
  "message": "API is healthy",
  "data": {
    "status": "ok",
    "timestamp": "2024-01-01T00:00:00Z"
  }
}
```

**Status Codes**:
- 200 OK - Health check passed
- 503 Service Unavailable - Health check failed

---

### Users

#### List Users
**GET /api/v1/users**

**Authentication**: Required

**Query Parameters**:
| Name | Type | Description |
|------|------|-------------|
| page | number | Page number (default: 1) |
| limit | number | Items per page (default: 10, max: 100) |

**Response**:
```json
{
  "success": true,
  "message": "Users retrieved",
  "data": {
    "data": [
      {
        "id": "uuid",
        "name": "John Doe",
        "email": "john@example.com",
        "isActive": true,
        "createdAt": "2024-01-01T00:00:00Z"
      }
    ],
    "total": 100,
    "page": 1,
    "limit": 10,
    "totalPages": 10
  }
}
```

#### Get User
**GET /api/v1/users/:id**

**Authentication**: Required

**URL Parameters**:
| Name | Type | Description |
|------|------|-------------|
| id | uuid | User UUID |

**Response**:
```json
{
  "success": true,
  "message": "User retrieved",
  "data": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  }
}
```

#### Create User
**POST /api/v1/users**

**Authentication**: Required (Admin)

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response**:
```json
{
  "success": true,
  "message": "User created",
  "data": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

#### Update User
**PATCH /api/v1/users/:id**

**Authentication**: Required (Admin or self)

**URL Parameters**:
| Name | Type | Description |
|------|------|-------------|
| id | uuid | User UUID |

**Request Body**:
```json
{
  "name": "Jane Doe",
  "isActive": true
}
```

**Response**:
```json
{
  "success": true,
  "message": "User updated",
  "data": {
    "id": "uuid",
    "name": "Jane Doe",
    "email": "john@example.com",
    "isActive": true,
    "updatedAt": "2024-01-01T00:00:00Z"
  }
}
```

#### Delete User
**DELETE /api/v1/users/:id**

**Authentication**: Required (Admin)

**URL Parameters**:
| Name | Type | Description |
|------|------|-------------|
| id | uuid | User UUID |

**Response**:
```json
{
  "success": true,
  "message": "User deleted",
  "data": null
}
```

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Authentication required",
  "errors": [
    {
      "field": "authorization",
      "message": "Invalid or missing token"
    }
  ]
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Insufficient permissions",
  "errors": [
    {
      "field": "authorization",
      "message": "Admin access required"
    }
  ]
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "User not found",
  "errors": [
    {
      "field": "id",
      "message": "User with id 'uuid' does not exist"
    }
  ]
}
```

### 409 Conflict
```json
{
  "success": false,
  "message": "Resource already exists",
  "errors": [
    {
      "field": "email",
      "message": "Email already in use"
    }
  ]
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error",
  "errors": []
}
```

## Rate Limiting

| Endpoint | Limit | Window |
|----------|-------|--------|
| Login | 5 requests | 1 minute |
| API Calls | 100 requests | 1 minute |

**Rate Limit Headers**:
- `X-RateLimit-Limit`: Total requests allowed
- `X-RateLimit-Remaining`: Requests remaining
- `X-RateLimit-Reset`: Reset time (Unix timestamp)

## Pagination

Default pagination for list endpoints:
- Page: 1
- Limit: 10
- Max limit: 100

Response includes pagination metadata:
```json
{
  "data": [...],
  "total": 100,
  "page": 1,
  "limit": 10,
  "totalPages": 10
}
```

---

## Swagger Documentation

Interactive API documentation available at:
**Development**: `http://localhost:3000/api/docs`
**Production**: `{baseUrl}/api/docs`

## Versioning

API version is included in URL path:
- Current version: `v1`
- Future versions: backward compatible additions only

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| v1.0.0 | 2024-01-01 | Initial release |