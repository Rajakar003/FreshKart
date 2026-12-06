
---
name: requirement-analysis
description: Analyze product requirements, identify dependencies, define acceptance criteria and document features or functional changes.
associated-agent: project-orchestrator
---

# Requirement Analysis Skill

## Objective
Convert business requests into clear, implementable requirements that guide development.

## Skills Used By
- **Project Orchestrator Agent**: Primary user for this skill
- **Tester Agent**: Consult for test case design
- **Project Architect Agent**: Consult for technical impact

## Process

### 1. Requirement Type Identification
- **Feature (FEAT-XXX)**: New functionality
- **Functional Change (CHANGE-XXX)**: Modify existing functionality  
- **Bug Fix (BUG-XXX)**: Fix defective behavior
- **Technical Task (TASK-XXX)**: Infrastructure/technical work

### 2. Business Analysis
1. Identify business objective
2. Identify user roles and personas
3. Define user stories (As a..., I want..., So that...)
4. Define functional requirements (FR-01, FR-02...)
5. Define non-functional requirements (NFR-01, NFR-02...)
6. Identify business rules (BR-01, BR-02...)
7. Identify edge cases and error scenarios
8. Identify dependencies (internal/external)

### 3. Technical Analysis
1. Identify frontend responsibilities
2. Identify backend responsibilities
3. Identify database changes needed
4. Identify API endpoints needed
5. Identify testing requirements

### 4. Acceptance Criteria Definition
Write as atomic, testable conditions:
- Given... When... Then...
- Should... Must...
- Pass/Fail criteria

### 5. Requirement Status Transition
Draft → Under Analysis → Approved → In Progress → In Review → Testing → Completed

## Requirement Quality Standards
Requirements must be:
- **Clear**: No ambiguity in language
- **Testable**: Can be verified by tester
- **Unambiguous**: Single interpretation
- **Traceable**: Link to user story
- **Independently understandable**: Self-contained

## Output
Create or update the appropriate file under requirements/:
- `features/` for new functionality
- `functional-changes/` for modifications
- `bugs/` for defect reports
- `technical-tasks/` for technical work

## Rules
- Never begin implementation when essential requirements are unclear
- All requirements must have acceptance criteria
- Dependencies must be identified before implementation
- All IDs must follow naming convention (FEAT-001, BUG-001)
- Open questions must be documented

## Verification Checklist
- [ ] Requirement type identified
- [ ] Business objective clear
- [ ] User stories defined
- [ ] Functional requirements specified
- [ ] Business rules documented
- [ ] Acceptance criteria testable
- [ ] Dependencies identified
- [ ] Status set appropriately
