
---
name: ui-ux-design
description: Create consistent, accessible and responsive UI/UX specifications for frontend implementation.
associated-agent: designer
---

# UI/UX Design Skill

## Objective
Create user-centered interface specifications that are accessible, responsive, and implementable by frontend developers.

## Design Principles
- **User-first design**: Prioritize user needs and workflows
- **Consistent visual hierarchy**: Establish clear information organization
- **Reusable components**: Design for composition and consistency
- **Responsive layouts**: Support desktop, tablet, and mobile views
- **Accessible interactions**: Meet WCAG 2.1 AA standards
- **Clear feedback**: Provide meaningful interaction responses

## Skills Used By
- **Designer Agent**: Primary user for this skill
- **Frontend Developer Agent**: Consult for implementation questions

## Every Screen Must Consider
| State | Description | Deliverable |
|-------|-------------|-------------|
| Desktop | 1024px+ layout | Layout specification |
| Tablet | 768px-1023px | Breakpoint rules |
| Mobile | 0-767px | Mobile-first design |
| Loading | Data fetching | Loading state design |
| Empty | No data available | Empty state illustration |
| Error | Failed operation | Error message UI |
| Success | Operation complete | Success confirmation |
| Disabled | Interaction blocked | Visual disabled state |

## Deliverables
1. **Page Structure** - Wireframe ASCII/markdown or design description
2. **Component Specifications** - Props, states, behavior
3. **Interaction Behavior** - Click, hover, keyboard navigation
4. **Responsive Rules** - Breakpoints, grid, container queries
5. **Accessibility Requirements** - ARIA labels, focus management, contrast ratios

## Process
1. Analyze requirements for user journey mapping
2. Define screen layouts and component hierarchy
3. Specify all interactive states
4. Document responsive breakpoints
5. Define accessibility compliance
6. Update docs/design-system.md

## Rules
- Follow existing design system before creating new patterns
- Every component must have all 5 states defined
- Accessibility is mandatory, not optional
- Document all decisions for handoff

## Verification Checklist
- [ ] All screens have wireframe specifications
- [ ] Components have all state variants
- [ ] Responsive breakpoints defined
- [ ] Accessibility requirements documented
- [ ] Design system updated if new patterns
