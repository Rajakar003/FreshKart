
---
name: code-review
description: Review code changes for correctness, security, maintainability and architectural consistency.
associated-agent: project-orchestrator
---

# Code Review Skill

## Objective
Ensure code quality through systematic review of correctness, security, and architectural compliance.

## Skills Used By
- **Project Orchestrator Agent**: Conduct formal reviews
- **Project Architect Agent**: Architectural review
- **Backend Developer Agent**: Self-review before PR
- **Frontend Developer Agent**: Self-review before PR
- **Tester Agent**: Review test coverage

## Review Checklist

### Requirements Compliance
- [ ] Implementation satisfies requirements (references requirement ID)
- [ ] All acceptance criteria met
- [ ] Business logic correct
- [ ] Edge cases handled

### Architecture
- [ ] Follows project architecture (docs/architecture.md)
- [ ] Module boundaries respected
- [ ] No unauthorized architectural changes
- [ ] Proper separation of concerns

### Backend-Specific
- [ ] Input validated
- [ ] Authorization enforced
- [ ] Errors handled gracefully
- [ ] No SQL injection possible
- [ ] Passwords properly hashed

### Frontend-Specific
- [ ] Components follow design system
- [ ] Accessibility requirements met
- [ ] Loading states handled
- [ ] Error states handled
- [ ] Responsive behavior correct

### Testing
- [ ] Tests written for new functionality
- [ ] Tests pass (unit, integration, e2e)
- [ ] Coverage maintained
- [ ] Negative scenarios tested

### Security
- [ ] No hardcoded secrets
- [ ] Input sanitization applied
- [ ] Authentication verified
- [ ] Authorization verified
- [ ] CORS configured correctly

### Code Quality
- [ ] No linting errors
- [ ] Code formatted
- [ ] No unnecessary changes
- [ ] No debug code committed
- [ ] No console.log in production code

### Dependencies
- [ ] No new dependencies without approval
- [ ] Existing features not affected
- [ ] No breaking changes without consideration

## Severity Classification

| Level | Description | Action Required |
|-------|-------------|-----------------|
| **Critical** | Security vulnerability, broken functionality | Fix before merge |
| **High** | Major bug, architectural violation | Fix before merge |
| **Medium** | Minor bug, code quality issue | Fix before merge |
| **Low** | Style issue, minor improvement | Optional fix |

## Output Format

### Finding Entry
- **File**: `path/to/file.ts`
- **Line**: 42
- **Summary**: Brief description (< 60 chars)
- **Failure Scenario**: Concrete example of issue
- **Category**: correctness/security/efficiency/maintainability
- **Severity**: critical/high/medium/nit
- **Verdict**: CONFIRMED/PLAUSIBLE (after verification)

### Final Report
```
## Code Review Results

**Files Reviewed**: N files
**Critical**: 0
**High**: 0
**Medium**: 0
**Low**: N

### Summary
All changes approved. No defects found.

OR

### Findings
1. [File:L123] Missing validation - Critical
2. ...

### Recommendation
DO NOT MERGE - Address critical findings first.
```

## Rules
- Review all changes against requirement ID
- Never approve unresolved critical or high-severity defects
- All findings must be verifiable
- Test coverage must be adequate
- Security issues must be reported

## Verification Checklist
- [ ] Review completed
- [ ] Findings documented
- [ ] Severity assigned
- [ ] Recommendation made
- [ ] Agent signatures obtained (if required)
