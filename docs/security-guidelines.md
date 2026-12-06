# Security Guidelines

## Overview

Security best practices for the full-stack application.

## Backend Security

### Authentication
- Use JWT for stateless authentication
- Access tokens: 15-30 min expiry
- Refresh tokens: 7-30 days expiry
- Store refresh tokens in HttpOnly, Secure cookies
- Rotate refresh tokens on use
- Invalidate all refresh tokens on password change

### Password Security
- Hash with bcrypt (minimum 12 rounds)
- Never store plaintext passwords
- Enforce minimum password complexity
- Check against common password lists
- Implement account lockout after failed attempts

### API Security
- Validate all inputs at controller level
- Use `ValidationPipe` with `whitelist: true`
- Sanitize user input
- Use parameterized queries (Prisma handles this)
- Never expose internal IDs (use UUIDs)
- Implement rate limiting

### CORS Configuration
```typescript
app.enableCors({
  origin: [process.env.FRONTEND_URL],
  credentials: true,
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
});
```

### Security Headers
Use helmet middleware:
- `Content-Security-Policy`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Strict-Transport-Security` (in production)

### Authorization
- Implement role-based access control (RBAC)
- Use guards for endpoint protection
- Verify authorization on every request
- Never trust client-side permissions

### Secrets Management
- Store secrets in environment variables
- Never commit `.env` files
- Use different secrets per environment
- Rotate secrets periodically
- Use `.env.example` for documentation

### Error Handling
- Never expose stack traces in production
- Use generic error messages for security errors
- Log detailed errors for debugging
- Return consistent error format

## Frontend Security

### Input Sanitization
- Sanitize all user input before display
- Use `DOMPurify` for HTML sanitization
- Encode output to prevent XSS

### Authentication
- Store tokens securely (HttpOnly cookies recommended)
- Never store tokens in localStorage for sensitive data
- Implement token refresh
- Handle token expiration gracefully

### CSRF Protection
- Use SameSite cookies
- Implement CSRF tokens for state-changing requests
- Verify Origin/Referer headers

### Content Security Policy
- Report CSP violations
- Use strict CSP in production
- Avoid inline scripts/styles

### API Security
- Never hardcode API keys
- Use environment variables
- Implement request signing for sensitive operations
- Validate all responses before use

## Database Security

### Connection
- Use SSL in production
- Restrict database user permissions
- Use connection pooling
- Never expose database to internet

### Data Protection
- Encrypt sensitive data at rest
- Hash PII where possible
- Implement data retention policies
- Use column-level security for sensitive data

### Query Security
- Use Prisma generated client (parameterized queries)
- Never write raw SQL
- Validate data before save
- Use bulk operations carefully

## Infrastructure Security

### Docker Security
- Use non-root containers
- Scan images for vulnerabilities
- Use .dockerignore
- Keep base images updated

### Network Security
- Use HTTPS everywhere
- Implement WAF rules
- Rate limit at load balancer
- Private network for database

### Secrets in CI/CD
- Use GitHub Secrets or similar
- Never log secrets
- Mask secrets in logs
- Rotate secrets after build

## Security Testing

### Static Analysis
- Use ESLint security plugins
- Use Prisma lint rules
- Run security scanners on CI

### Penetration Testing
- Regular security assessments
- Dependency vulnerability scanning
- OWASP Top 10 coverage

### Code Review Checklist
- [ ] Input validation present
- [ ] Output encoding applied
- [ ] Authentication verified
- [ ] Authorization enforced
- [ ] Secrets not exposed
- [ ] Rate limiting implemented
- [ ] Security headers present
- [ ] Error messages safe

## Incident Response

### Reporting Security Issues
- Use responsible disclosure
- Report to security@yourdomain.com
- Include reproduction steps

### Security Updates
- Subscribe to security advisories
- Update dependencies regularly
- Test security patches

## Compliance

### GDPR / Privacy
- Implement data minimization
- Provide data export capability
- Implement data deletion
- Record consent for data processing

### Other Regulations
- HIPAA (if applicable)
- PCI-DSS (if processing payments)
- SOC2 (for enterprise customers)