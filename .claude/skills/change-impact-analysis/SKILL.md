---
name: change-impact-analysis
description: Analyze the impact of changes on existing code, architecture, and systems to identify risks and dependencies.
associated-agent: project-orchestrator
---

# Change Impact Analysis Skill

## Objective
Identify and document the effects of proposed changes before implementation to minimize risks and ensure comprehensive coverage.

## Analysis Areas

### 1. Code Impact
- Files that will be modified
- Files that depend on changes
- Breaking vs non-breaking changes
- Backward compatibility requirements

### 2. Database Impact
- Schema changes required
- Migration complexity
- Data migration needs
- Index changes
- Constraint changes

### 3. API Impact
- Endpoints affected
- Request/response format changes
- New dependencies
- Rate limiting adjustments

### 4. Frontend Impact
- Components affected
- State management changes
- API integration updates
- UI/UX changes required

### 5. Authentication/Authorization Impact
- Role permissions changes
- New permission requirements
- Token validity changes
- Session handling updates

### 6. Testing Impact
- Unit tests needed
- Integration tests needed
- E2E tests affected
- Test data requirements

### 7. Documentation Impact
- API documentation updates
- User guides
- Admin guides
- Architecture documentation

## Risk Assessment

| Risk Level | Description | Mitigation |
|------------|-------------|------------|
| Critical | Data loss, security breach | Emergency rollback plan |
| High | Breaking change, major downtime | Staged rollout |
| Medium | Minor bugs, performance impact | Testing, monitoring |
| Low | Cosmetic issues | Post-release fix |

## Dependency Mapping

### Internal Dependencies
- Other features/tasks
- Shared components
- Common services

### External Dependencies
- Third-party APIs
- Services integration
- Environment variables

## Analysis Process

1. **Read requirement document** - Understand scope
2. **Review existing code** - Identify affected areas
3. **Map dependencies** - Forward and backward
4. **Assess risks** - Rate each impact area
5. **Create mitigation plan** - Address high risks
6. **Document findings** - For stakeholder review

## Analysis Template

```
## Impact Analysis for FEAT-XXX

### Overview
Brief description of changes

### Code Impact
- Files: list of files
- Breaking: Yes/No
- Dependencies: list

### Database Impact
- Schema: changes needed
- Migrations: complexity

### API Impact
- Endpoints: affected endpoints
- Authentication: changes needed

### Frontend Impact
- Components: affected components
- States: new states needed

### Risks
- Critical: risk description
- High: risk description

### Dependencies
- Internal: list
- External: list

### Mitigations
- Action: description
```

## Rules
- Analyze BEFORE implementation
- Consider all impact areas
- Document dependencies
- Assess risks for each area
- Plan mitigations for high risks

## Deliverables
- Impact analysis document
- Risk assessment matrix
- Mitigation plan
- Dependency map

## Verification Checklist
- [ ] All code areas analyzed
- [ ] Database impact documented
- [ ] API changes identified
- [ ] Frontend impact assessed
- [ ] Risks rated
- [ ] Mitigations defined