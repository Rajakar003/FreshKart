---
name: authentication-security
description: Implement authentication and authorization using JWT, guards, and secure password handling.
associated-agent: backend-developer
---

# Authentication & Security Skill

## Standards

### Password Handling
- Use `bcrypt` with minimum 12 rounds
- Never store plaintext passwords
- Hash before saving to database
- Verify using `bcrypt.compare()`

### JWT Implementation
- Use `@nestjs/jwt` module
- Access tokens: short expiry (15-30 min)
- Refresh tokens: long expiry (7-30 days), stored securely
- Sign with strong secret (min 32 chars)
- Include user ID and roles in payload

### Guards
- `JwtAuthGuard`: Validates access token
- `RolesGuard`: Checks user roles/permissions
- `OptionalAuthGuard`: Allows unauthenticated access

### Decorators
- `@CurrentUser()`: Extract user from request
- `@Roles(...roles)`: Specify required roles
- `@Public()`: Mark endpoint as public

### Authentication Flow
1. User registers → create user with hashed password
2. User logs in → validate credentials → issue access + refresh tokens
3. Client stores tokens (HttpOnly cookies or secure storage)
4. Requests include access token in Authorization header
5. Access token expires → use refresh token to get new pair
6. Logout → invalidate refresh token

### Password Reset
- Generate secure token
- Send via email (time-limited)
- Validate token on reset
- Hash new password
- Invalidate all refresh tokens

### Security Headers
- Use `helmet` middleware
- Configure CSP, HSTS, X-Frame-Options
- Disable X-Powered-By

### CORS
- Restrict to frontend origin
- Allow credentials if using cookies
- Specify allowed methods/headers

### Rate Limiting
- Use `@nestjs/throttler`
- Configure per-endpoint limits
- Stricter limits on auth endpoints

## Rules
- Never log passwords or tokens
- Always hash passwords before storage
- Use HTTPS in production
- Rotate secrets periodically
- Invalidate tokens on password change
- Implement account lockout after failed attempts

## Deliverables
- Auth module with register/login/refresh/logout
- JWT strategy and guards
- Password hashing service
- Role-based access control
- Security middleware
- Tests for auth flows

## Verification
- Login returns tokens
- Protected endpoints reject invalid tokens
- Roles enforced correctly
- Passwords never in logs
- Rate limiting works
- Helmet headers present