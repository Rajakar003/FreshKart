---
name: requirement-documentation
description: Create, update, and maintain requirement documents with proper structure, acceptance criteria, and lifecycle management.
associated-agent: project-orchestrator
---

# Requirement Documentation Skill

## Objective
Create clear, structured, and actionable requirement documents that guide development and testing.

## Requirement Types & Locations

| Type | ID Format | Location |
|------|-----------|----------|
| Feature | FEAT-001 | `requirements/features/` |
| Functional Change | CHANGE-001 | `requirements/functional-changes/` |
| Bug Fix | BUG-001 | `requirements/bugs/` |
| Technical Task | TASK-001 | `requirements/technical-tasks/` |
| Test Case | TEST-001 | `requirements/test-cases/` |

## Document Structure

### Standard Format
1. **Metadata** - ID, Name, Status, Priority, Created Date, Owner
2. **Business Objective** - What problem this solves
3. **Feature Overview** - Description and expected behavior
4. **User Roles** - Who can access what
5. **User Stories** - As a..., I want..., So that...
6. **Functional Requirements** - FR-01, FR-02...
7. **Non-Functional Requirements** - Performance, Availability, Scalability
8. **Business Rules** - BR-01, BR-02...
9. **UI/UX Requirements** - Screens, Components, Interactions
10. **Backend Requirements** - APIs, Database, Validation, Authorization
11. **Integration Points** - External systems
12. **Acceptance Criteria** - AC-01, AC-02...
13. **Edge Cases** - What happens when...
14. **Dependencies** - Internal and External
15. **Testing Requirements** - Positive, Negative, Integration, Regression
16. **Implementation Tasks** - Who does what
17. **Documentation Impact** - What docs need updating
18. **Deployment Considerations** - Migrations, Env vars, Flags
19. **Completion Checklist** - Implementation, Test, Doc, Deploy status

## Status Lifecycle
```
Draft → Under Analysis → Approved → In Progress → In Review → Testing → Completed
                                      ↘ Blocked ↗          ↘ Rejected ↗  ↘ Archive ↗
                                      ↘ On Hold ↗
```

## Template Location
Use existing templates:
- `requirements/features/feature-template.md` for new features
- `requirements/bugs/bug-template.md` for bug fixes
- `requirements/functional-changes/change-template.md` for functional changes

## Document Quality Standards
Requirements must be:
- **Clear**: No ambiguity in language
- **Testable**: Can be verified by tester
- **Unambiguous**: Single interpretation
- **Traceable**: Link to user story
- **Actionable**: Can be assigned to someone

## Rules
- Never begin implementation without documented requirements
- All requirements must have acceptance criteria
- Dependencies must be identified before implementation
- All IDs must follow naming convention (FEAT-001, BUG-001)
- Open questions must be documented

## Deliverables
- Requirement document in appropriate folder
- Acceptance criteria defined
- Implementation tasks breakdown
- Status updated appropriately

## Verification Checklist
- [ ] Requirement type identified
- [ ] Business objective clear
- [ ] User stories defined
- [ ] Functional requirements specified
- [ ] Acceptance criteria testable
- [ ] Dependencies identified
- [ ] Status set appropriately