
---
name: testing
description: Create and execute functional, integration, negative and regression tests.
associated-agent: tester
---

# Testing Skill

## Objective
Create comprehensive test coverage to verify implementation meets acceptance criteria and identify defects.

## Skills Used By
- **Tester Agent**: Primary user for this skill
- **Backend Developer Agent**: Consult for backend testing patterns
- **Frontend Developer Agent**: Consult for frontend testing patterns
- **Project Orchestrator Agent**: Report test results

## Testing Process

### 1. Requirement Understanding
- Read requirement document
- Identify all acceptance criteria
- Understand business rules
- Identify edge cases

### 2. Test Planning
- Create test plan document
- Define test scenarios
- Identify positive and negative cases
- Plan boundary condition testing
- Plan integration testing

### 3. Test Case Design

#### Test Case Format
```
TEST-XXX: [Test Name]
Requirement ID: REQ-XXX
Test Scenario: [Description]
Preconditions: [State needed]
Test Steps:
1. ...
2. ...
3. ...
Expected Result: [What should happen]
Actual Result: [What happened]
Status: PASS|FAIL|BLOCKED
Execution Date: YYYY-MM-DD
```

### 4. Test Execution
1. Execute positive test cases
2. Execute negative test cases
3. Test boundary conditions
4. Test API integrations
5. Test UI integrations
6. Perform regression testing

### 5. Reporting
- Record PASS, FAIL or BLOCKED
- Attach evidence (screenshots, logs)
- Document reproduction steps for failures
- Prioritize defects by severity

## Test Coverage Requirements

| Test Type | Coverage | Agent |
|-----------|----------|-------|
| Unit Tests | 100% services | Backend Dev / Frontend Dev |
| Integration Tests | 100% API routes | Backend Dev |
| Component Tests | 100% UI components | Frontend Dev |
| E2E Tests | Critical flows | Tester |
| API Tests | All endpoints | Tester |
| Regression Tests | Affected areas | Tester |

## Defect Reporting
**Format: BUG-XXX**
- Steps to reproduce
- Expected vs actual behavior
- Severity (Critical/High/Medium/Low)
- Environment details
- Evidence (screenshots, logs)

## Rules
- Never claim test execution without evidence
- All acceptance criteria must have tests
- Positive AND negative scenarios required
- Boundary conditions must be tested
- Regression testing after changes
- Defects must be documented before fixes

## Deliverables
- Test plan
- Test cases
- Test execution report
- Defect reports
- Regression test results
- Acceptance validation

## Verification Checklist
- [ ] All acceptance criteria tested
- [ ] Positive scenarios pass
- [ ] Negative scenarios handled
- [ ] Edge cases tested
- [ ] Integration verified
- [ ] Regression tests pass
- [ ] Defects documented (if any)
