
# Project Development Orchestration

## Objective
Build and maintain the project using specialized Claude Code subagents with clearly defined skills and coordination workflows.

## Available Agents & Their Skills

### 1. Project Orchestrator (`project-orchestrator.md`)
**Primary Skills Used:**
- requirement-analysis
- requirement-documentation
- change-impact-analysis
- code-review
- documentation-management

**Responsibilities:**
- Analyze requirements and create documentation
- Delegate tasks with context to appropriate agents
- Coordinate agent execution and manage dependencies
- Review implementation reports
- Verify acceptance criteria before completion
- Archive completed requirements

---

### 2. Project Architect (`project-architect.md`)
**Primary Skills Used:**
- system-architecture
- technical-planning
- api-contract-design
- database-design
- architecture-review
- technical-documentation
- security-review
- code-review

**Responsibilities:**
- Define and maintain application architecture
- Review technical decisions and risks
- Establish module boundaries
- Define API contracts and database design
- Document architectural decisions

---

### 3. Designer (`designer.md`)
**Primary Skills Used:**
- ui-ux-design
- design-system
- responsive-ui
- accessibility
- user-journey-analysis
- wireframe-specification

**Responsibilities:**
- UI/UX design and specifications
- User journey mapping
- Wireframes and layouts
- Design system maintenance
- Component specifications
- Accessibility compliance

---

### 4. Backend Developer (`backend-developer.md`)
**Primary Skills Used:**
- backend-architecture (directory: backend-architecture)
- nestjs-development
- prisma-database
- api-development
- authentication-security
- backend-validation
- error-handling
- backend-testing

**Responsibilities:**
- NestJS API development
- Prisma database operations
- Business logic implementation
- Authentication/authorization
- Validation and error handling
- Backend testing

---

### 5. Frontend Developer (`frontend-developer.md`)
**Primary Skills Used:**
- frontend-architecture
- react-development
- typescript-development
- component-development
- state-management
- api-integration
- form-validation
- responsive-design
- frontend-testing
- frontend-code-review
- frontend-documentation

**Responsibilities:**
- React component development
- TypeScript implementation
- API integration
- State management
- Form validation
- Responsive layouts
- Frontend testing

---

### 6. Tester (`tester.md`)
**Primary Skills Used:**
- requirement-based-testing
- test-case-design
- api-testing
- integration-testing
- regression-testing
- bug-reporting
- acceptance-validation

**Responsibilities:**
- Test planning and case design
- Functional and unit testing
- Integration testing
- API testing
- Regression testing
- Bug reporting
- Acceptance criteria verification

---

## Workflow Rules

### Step 1: Understand Requirements
- Read the relevant files inside requirements/.
- Identify whether the task is a new feature, functional change, or bug fix.
- Identify missing information and assumptions.
- Never silently invent business requirements.

### Step 2: Requirement Documentation
- Create or update the appropriate requirement Markdown file.
- Define acceptance criteria.
- Identify frontend, backend, design and testing responsibilities.
- Obtain clarification when essential requirements are missing.

### Step 3: Design Coordination
- Project Orchestrator delegates to Designer
- Designer reviews requirement and creates specifications
- Review design decisions before implementation
- Update docs/design-system.md when shared design rules change

### Step 4: Architecture Review
- Project Architect reviews technical impact
- Defines API contracts and database design
- Identifies risks and mitigation strategies
- Documents architectural decisions

### Step 5: Backend Development
- Project Orchestrator delegates to Backend Developer with requirement ID
- Backend Developer implements following architecture contracts
- Implements Prisma changes and creates APIs
- Writes backend tests
- Documents API changes

### Step 6: Frontend Development
- Project Orchestrator delegates to Frontend Developer with requirement ID
- Frontend Developer implements following design specifications
- Integrates with documented API contracts
- Handles loading, empty, error and success states
- Writes frontend tests

**Parallel Execution:** Frontend and Backend may work in parallel after contracts are agreed upon.

### Step 7: Testing
- Project Orchestrator delegates to Tester with requirement ID
- Tester validates acceptance criteria
- Creates and executes test cases
- Reports failed tests and unresolved bugs
- Performs regression testing

### Step 8: Review and Completion
- Project Orchestrator reviews all agent deliverables
- Verifies all acceptance criteria are satisfied
- Updates requirement status
- Archives completed requirements

## Mandatory Rules

- Always inspect the existing project before changing code.
- Never overwrite existing functionality without understanding its impact.
- Never assume an API contract.
- Never implement undocumented business logic.
- Reuse existing components and architecture where possible.
- Keep changes focused and avoid unrelated refactoring.
- Do not mark a task complete when tests are failing.
- Agents must report files changed, decisions made, and outstanding issues.
- Follow project-specific security and coding standards.
- **Every code change must reference a requirement ID.**

## Requirement Management

### Requirement Types & IDs
| Type | ID Format | Location |
|------|-----------|----------|
| Feature | FEAT-001 | `requirements/features/` |
| Functional Change | CHANGE-001 | `requirements/functional-changes/` |
| Bug Fix | BUG-001 | `requirements/bugs/` |
| Technical Task | TASK-001 | `requirements/technical-tasks/` |
| Test Case | TEST-001 | `requirements/test-cases/` |

### Status Lifecycle
```
Draft → Under Analysis → Approved → In Progress → In Review → Testing → Completed
                                      ↘ Blocked ↗      ↘ Rejected ↗  ↘ Archive ↗
                                      ↘ On Hold ↗
```

### Storage Rules
- Active requirements in source folders
- Completed requirements in `requirements/completed/`
- Archived requirements in `requirements/archive/`

## Agent Coordination Rules

1. **Orchestrator First:** Requirements analysis always starts with Project Orchestrator
2. **Explicit Delegation:** Never delegate without requirement ID and context
3. **Contract First:** Architecture and design must be agreed before implementation
4. **Parallel Safe:** Frontend and Backend may work in parallel after contracts
5. **Test Last:** Testing happens after implementation is complete
6. **Review Required:** All deliverables must be reviewed before marking complete
7. **No Dual Modification:** Never have multiple agents modify same files without coordination plan
8. **Reference Everything:** All code, tests, and docs must reference requirement ID

## Skill Usage

Each skill has an `associated-agent` field indicating which agent primarily uses it:
- Skills in `.claude/skills/` directory
- Agents should use skills marked with their `associated-agent`
- Consult related skills for cross-functional concerns

## Global Development Standards

- **Requirement-first development:** Never start implementation without documented requirements
- **Modular architecture:** Keep components focused and reusable
- **Separation of concerns:** Business logic separate from presentation
- **Reusable components:** Build once, use everywhere
- **Secure coding:** Validate inputs, hash passwords, protect secrets
- **Consistent error handling:** Standard error response format
- **Automated testing:** Test coverage required for all changes
- **Documentation maintenance:** Keep docs in sync with implementation
