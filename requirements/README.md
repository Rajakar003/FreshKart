
# Requirements Management

All product requirements must be documented here.

## Folder Structure

- features/: New feature requirements.
- functional-changes/: Modifications to existing functionality.
- bugs/: Bug reports and fixes.
- completed/: Archived completed requirements.

## Naming Convention

FEAT-001-feature-name.md
CHANGE-001-change-name.md
BUG-001-bug-name.md

## Status Lifecycle

Draft
  ↓
Approved
  ↓
In Progress
  ↓
In Review
  ↓
Testing
  ↓
Completed

Alternative statuses:
- Blocked
- Rejected

## Mandatory Rules

1. Every feature must have a requirement ID.
2. Every functional change must document current and expected behavior.
3. Every requirement must have acceptance criteria.
4. Implementation must reference its requirement ID.
5. Tester must verify acceptance criteria.
6. Completed requirements must be moved to completed/.
7. Never delete historical requirements without authorization.
