# Code Review Standards

## Purpose

Ensure code quality through systematic review of correctness, security, maintainability, and architectural consistency.

## Review Process

### 1. Preparation
- Reviewer reads CLAUDE.md and relevant requirements
- Understands the feature/change scope
- Reviews affected files

### 2. Review Checklist

#### Requirements Compliance
- [ ] Implementation satisfies requirements (references requirement ID)
- [ ] All acceptance criteria met
- [ ] Business logic correct
- [ ] Edge cases handled

#### Architecture & Design
- [ ] Follows project architecture (docs/architecture.md)
- [ ] Module boundaries respected
- [ ] No unauthorized architectural changes
- [ ] Separation of concerns maintained
- [ ] Reusable components used appropriately

#### Backend-Specific
- [ ] Input validated at controller level
- [ ] Authorization enforced on protected endpoints
- [ ] Errors handled gracefully
- [ ] Security: No SQL injection, no hardcoded secrets
- [ ] Passwords properly hashed
- [ ] Database migrations correct

#### Frontend-Specific
- [ ] Components follow design system (docs/design-system.md)
- [ ] Accessibility requirements met (WCAG 2.1 AA)
- [ ] Loading states handled
- [ ] Error states handled
- [ ] Responsive behavior correct
- [ ] No hardcoded API responses

#### Testing
- [ ] Unit tests added/modified
- [ ] Tests pass (locally)
- [ ] Coverage maintained (80% minimum)
- [ ] Integration tests for API changes
- [ ] Frontend tests for component changes
- [ ] Edge cases tested

#### Code Quality
- [ ] No linting errors (`pnpm lint`)
- [ ] Code formatted (`pnpm format`)
- [ ] TypeScript compiles without errors
- [ ] No debug code (`console.log`, etc.)
- [ ] No unnecessary changes
- [ ] Clear, descriptive variable/function names
- [ ] Comments updated

#### Security
- [ ] Input validation present
- [ ] Output encoding applied
- [ ] Authentication verified
- [ ] Authorization verified
- [ ] Secrets not exposed in code
- [ ] CORS configured correctly

#### Documentation
- [ ] API documentation updated
- [ ] Code comments clear
- [ ] README updated if needed

## Severity Classification

| Level | Description | Action Required |
|-------|-------------|-----------------|
| **Critical** | Security vulnerability, broken functionality, failing tests | Fix before approval |
| **High** | Major bug, architectural violation, missing tests | Fix before approval |
| **Medium** | Minor bug, code quality issue, minor test gap | Fix before merge |
| **Low** | Style issue, minor improvement suggestion | Optional fix |

## Review Output Format

### Summary
```
## Code Review Results

**Files Reviewed**: N files
**Critical**: 0
**High**: 0
**Medium**: N
**Low**: N

### Summary
All changes approved. Minor suggestions noted.
```

### Findings (if any)
```markdown
### Findings
1. [File:L123] Missing validation - Medium
   - Description: User input not validated before database save
   - Fix: Add class-validator decorators to DTO

2. [File:src/components/Button.tsx:L45] Inconsistent styling - Low
   - Description: Button uses inline styles instead of design tokens
   - Fix: Use CSS classes from design system
```

### Recommendation
- APPROVED - All issues addressed
- APPROVED WITH SUGGESTIONS - Low/medium issues noted
- CHANGES REQUESTED - High/critical issues need fixing

## Review Checklist (for reviewers)

- [ ] Requirement ID referenced in commit/message
- [ ] Code review completed
- [ ] Findings documented
- [ ] Severity assigned appropriately
- [ ] Recommendation made
- [ ] Agent signatures obtained (if required by workflow)

## Rules
- Review all changes against requirement ID
- Never approve unresolved critical or high-severity defects
- All findings must be verifiable
- Test coverage must be adequate
- Security issues must be reported
- Be constructive and specific in feedback