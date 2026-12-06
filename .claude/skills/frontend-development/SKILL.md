---
name: frontend-development
description: Build maintainable, reusable and accessible frontend applications using React, TypeScript, Vite, and mandatory external CSS stylesheets.
---

# Frontend Development Skill

## Objective

Implement maintainable, responsive, accessible React frontend applications that integrate seamlessly with backend APIs and follow a strict external CSS architecture.

## Skills Used By

- **Frontend Developer Agent**: Primary user for this skill
- **Tester Agent**: Consult for testing approaches
- **Designer Agent**: Follow design specifications
- **Project Architect Agent**: Consult for architectural decisions

---

## Standards

### 1. Architecture

Follow a feature-based folder structure. Use modular and reusable component design. Separate components, hooks, services, styles, and utilities. Use TypeScript for type safety. Maintain consistent import paths. Keep business logic separate from presentation logic. Avoid unnecessary dependencies and unrelated changes.

### 2. Mandatory External CSS Enforcement

**STRICT RULE**: Every UI JSX/TSX component and HTML page MUST have its own external CSS stylesheet.

This rule is mandatory for all frontend development tasks.

#### CSS File Requirements

- Every .jsx component must have a corresponding .css file.
- Every .tsx component must have a corresponding .css file.
- Every standalone .html page must have a corresponding external .css file.
- CSS must be stored separately from JSX, TSX, and HTML markup.
- Import the corresponding stylesheet into each React component.
- Link external stylesheets using `<link>` in standalone HTML pages.
- Use component-specific CSS class names to avoid style conflicts.
- Follow a consistent naming convention.

#### Required File Structure

**Example React feature:**

```
src/
├── features/
│   └── dashboard/
│       ├── components/
│       │   ├── Dashboard.jsx
│       │   ├── Dashboard.css
│       │   ├── DashboardHeader.jsx
│       │   ├── DashboardHeader.css
│       │   └── DashboardCard.jsx
│       │   └── DashboardCard.css
│       ├── hooks/
│       ├── services/
│       └── index.js
```

**Example standalone HTML page:**

```
pages/
├── login.html
├── login.css
├── register.html
└── register.css
```

#### CSS Implementation Rules

- Never write component styling directly inside JSX or TSX.
- Never use inline `style={{}}` attributes for styling.
- Never use HTML inline `style` attributes.
- Never embed CSS using `<style>` tags in HTML or JSX.
- Never use JavaScript-generated CSS as a replacement for external stylesheets.
- Use CSS classes for all visual styling.
- Use CSS variables for reusable colors, spacing, typography, and design tokens.
- Use media queries in external CSS files for responsive layouts.
- Keep styles scoped through meaningful component-specific class names.
- Reuse shared design tokens and global styles without eliminating component-specific stylesheets.
- Use CSS Modules only when the project explicitly adopts that convention.
- Do not create empty CSS files merely to satisfy this requirement. Each stylesheet must contain the actual styles for its component.

#### Allowed Exceptions

Inline styling is permitted only when:

1. Explicitly requested by the user.
2. Required by a third-party library that cannot reasonably use external CSS.
3. A dynamic visual value genuinely requires runtime styling and cannot reasonably be represented through CSS classes or CSS custom properties.

Any exception must be minimal and justified.

### 3. Component Design

- Use functional React components with hooks.
- Reuse existing components wherever possible.
- Follow the project's design system.
- Every UI component must have its corresponding external CSS file.
- Handle loading, success, error, empty, and disabled states.
- Make components reusable and independently testable.
- Use semantic HTML elements.
- Provide accessible labels, keyboard navigation, and appropriate ARIA attributes.

### 4. State Management

- Use TanStack Query for server state.
- Use React Context or useReducer for shared local state.
- Use useState for simple component-level state.
- Lift state up or create custom hooks when appropriate.
- Avoid unnecessary prop drilling.
- Avoid duplicating server state in local state.

### 5. API Integration

- Use Axios for API calls.
- Store API base URLs in environment variables.
- Handle authentication using Axios interceptors.
- Transform responses into UI-friendly formats.
- Handle API errors gracefully.
- Never hardcode API responses.
- Never bypass backend validation.
- Provide appropriate loading and error states.
- Keep API services separate from UI components.

### 6. UI States

Every interactive component must consider the following states:

| State | Implementation |
|-------|----------------|
| Loading | Spinner or skeleton view |
| Success | Display data/content |
| Error | User-friendly error message |
| Empty | Meaningful empty state |
| Disabled | Visually disabled and non-interactive |
| Responsive | Adapt layout to screen size |
| Accessibility | Keyboard and screen-reader support |

All state-related visual styling must be implemented in external CSS files.

### 7. Responsive Design

- Follow a mobile-first approach.
- Support mobile, tablet, laptop, and desktop screens.
- Use CSS Flexbox and Grid appropriately.
- Use responsive units where appropriate.
- Define breakpoints in external CSS.
- Prevent horizontal overflow.
- Ensure forms, tables, navigation, and dialogs work on smaller screens.

### 8. Accessibility

- Follow WCAG 2.1 AA guidelines.
- Use semantic HTML.
- Ensure sufficient color contrast.
- Support keyboard navigation.
- Provide visible focus indicators.
- Associate form labels with inputs.
- Include appropriate ARIA attributes when necessary.
- Respect reduced-motion preferences.

### 9. Performance

- Use lazy loading where appropriate.
- Optimize images and assets.
- Avoid unnecessary re-renders.
- Use code splitting when beneficial.
- Avoid oversized CSS selectors and redundant styles.
- Remove unused CSS.
- Keep component and stylesheet dependencies manageable.

---

## Naming Conventions

| Item | Convention | Example |
|------|------------|---------|
| React component | PascalCase | `UserProfile.jsx` |
| Component CSS | Matching filename | `UserProfile.css` |
| Hooks | camelCase with use prefix | `useUserData.js` |
| Services | camelCase | `userService.js` |
| CSS classes | kebab-case | `.user-profile-card` |
| CSS variables | kebab-case | `--primary-color` |

---

## Quality Attributes

- **Responsive**: Mobile-first and breakpoint support.
- **Accessible**: WCAG 2.1 AA compliance.
- **Performant**: Lazy loading and optimized rendering.
- **Maintainable**: Clean, modular code.
- **Reusable**: Props-based components.
- **Consistent**: Follow the established design system.
- **Separation of Concerns**: JSX/HTML for structure, CSS for presentation, JavaScript/TypeScript for behavior.

---

## Rules (Mandatory)

- Every JSX/TSX UI component MUST have a corresponding external CSS file.
- Every standalone HTML page MUST have a corresponding external CSS file.
- Never put CSS directly inside JSX, TSX, or HTML.
- Never use inline styles unless an explicitly permitted exception applies.
- Never use embedded `<style>` blocks.
- Never leave component styles mixed with application logic.
- Never hardcode API responses.
- Never bypass backend validation.
- Never introduce unrelated changes.
- Always maintain accessibility.
- Always handle API error states.
- Always follow the existing design system.
- Reuse existing shared CSS and design tokens where appropriate.
- Never create empty placeholder stylesheets.
- Do not consider a UI implementation complete until its external CSS is implemented and imported or linked.

---

## Deliverables

- Implemented pages and components.
- Separate external CSS stylesheet for every JSX/TSX component and standalone HTML page.
- API integration with error handling.
- State management implementation.
- Form validation.
- Responsive layouts.
- Accessibility implementation.
- Frontend tests.
- Performance optimization.
- Clean and maintainable folder structure.

---

## Verification Checklist

Before marking a task complete, verify:

### Component and CSS Compliance

- [ ] Every .jsx file has a corresponding .css file.
- [ ] Every .tsx file has a corresponding .css file.
- [ ] Every standalone .html page has a corresponding .css file.
- [ ] Every stylesheet is imported or linked correctly.
- [ ] No inline style attributes exist without an approved exception.
- [ ] No embedded `<style>` blocks exist.
- [ ] No empty placeholder CSS files exist.
- [ ] CSS class naming is consistent.
- [ ] Responsive styles are implemented in external CSS.

### Functional Compliance

- [ ] All components render correctly.
- [ ] Loading, success, error, empty, and disabled states are handled.
- [ ] API calls and errors are handled.
- [ ] Forms have appropriate validation.
- [ ] Responsive on all supported breakpoints.
- [ ] Accessible through keyboard and screen readers.
- [ ] Tests are written and passing.
- [ ] No unrelated changes are introduced.

---

## Enforcement Policy

The frontend developer MUST NOT mark any implementation as complete until external CSS compliance has been verified.

If a JSX, TSX, or HTML UI file is missing its corresponding external CSS stylesheet, the implementation is incomplete and must be corrected before delivery.

External CSS separation is a mandatory architectural requirement, not an optional coding preference.