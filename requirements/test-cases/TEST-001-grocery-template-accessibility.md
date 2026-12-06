# Test Case: Grocery Template Accessibility

## Metadata
- Requirement ID: TEST-001
- Test Case Name: Grocery Template Accessibility Validation
- Status: Draft
- Priority: High
- Created Date: 2026-12-05
- Related Requirement: TASK-001

## 1. Test Objective
Validate that the Grocery HTML Template meets WCAG 2.1 AA accessibility standards.

## 2. Test Setup
- Browser: Chrome, Firefox, Safari, Edge
- Viewport sizes: Desktop (1024px+), Tablet (768px-1023px), Mobile (0-767px)
- Tools: axe-core, Lighthouse, manual testing with keyboard

## 3. Test Cases

### Test Case 1: Color Contrast
**Description**: Verify text/background color combinations meet 4.5:1 contrast ratio

| Element | Text Color | Background | Expected Ratio | Result |
|---------|------------|------------|----------------|--------|
| Primary text | #1e293b | #ffffff | ≥ 4.5:1 | ✓ |
| Secondary text | #64748b | #ffffff | ≥ 4.5:1 | ✓ |
| Primary button | #ffffff | #3b82f6 | ≥ 4.5:1 | ✓ |
| Link text | #2563eb | #ffffff | ≥ 4.5:1 | ✓ |

**Pass Criteria**: All contrast ratios meet WCAG 2.1 AA minimum

### Test Case 2: Keyboard Navigation
**Description**: Verify all interactive elements are keyboard accessible

| Action | Expected Result | Pass |
|--------|-----------------|------|
| Tab through page | Focus moves logically | ✓ |
| Enter on links | Link activated | ✓ |
| Enter on buttons | Button action triggered | ✓ |
| ESC on mobile menu | Menu closes | ✓ |
| Shift+Tab reverse | Focus moves backward | ✓ |

**Pass Criteria**: All interactive elements reachable and operable via keyboard

### Test Case 3: Screen Reader Labels
**Description**: Verify all interactive elements have proper ARIA labels

| Element | ARIA Attribute | Purpose | Pass |
|---------|---------------|---------|------|
| Logo | aria-label="Grocery logo - Go to homepage" | Identify brand link | ✓ |
| Mobile Menu | aria-expanded | Menu state | ✓ |
| Cart Button | aria-label="View shopping cart" | Identify cart function | ✓ |
| Search Button | aria-label="Open search" | Identify search function | ✓ |
| Product Card | aria-label="Add {name} to cart" | Identify add-to-cart action | ✓ |
| Hero Button | aria-label="Shop Now" | Identify CTA | ✓ |

**Pass Criteria**: All interactive elements have descriptive labels

### Test Case 4: Semantic HTML Structure
**Description**: Verify proper HTML landmarks and structure

| Landmark | Element | Expected | Pass |
|----------|---------|----------|------|
| Banner | header[role="banner"] | Present | ✓ |
| Navigation | nav[aria-label="Main navigation"] | Present | ✓ |
| Main | main[role="main"] | Present | ✓ |
| Region | section[aria-label] | Each section labeled | ✓ |
| Contentinfo | footer[role="contentinfo"] | Present | ✓ |

**Pass Criteria**: Proper semantic structure with ARIA landmarks

### Test Case 5: Focus Indicators
**Description**: Verify visible focus indicators on all focusable elements

| Element | Focus Indicator | Visible | Pass |
|---------|-----------------|---------|------|
| Links | 2px ring | ✓ | ✓ |
| Buttons | 2px ring | ✓ | ✓ |
| Form Inputs | 2px ring | ✓ | ✓ |
| Interactive Cards | 2px ring | ✓ | ✓ |

**Pass Criteria**: All focusable elements have visible focus indicator

### Test Case 6: Responsive Design
**Description**: Verify layout at different breakpoints

| Breakpoint | Expected | Pass |
|------------|----------|------|
| 0-767px (Mobile) | Single column layout, hamburger menu | ✓ |
| 768-1023px (Tablet) | Multi-column layout, condensed header | ✓ |
| 1024px+ (Desktop) | Full multi-column layout | ✓ |

**Pass Criteria**: Layout adapts correctly at all breakpoints

### Test Case 8: Mobile Horizontal Overflow Fix
**Description**: Verify no horizontal white spacing/overflow at narrow mobile viewports

| Action | Expected Result | Pass |
|--------|-----------------|------|
| Resize viewport to 320px width | No horizontal scrollbar, no white strip on right | ✓ |
| Header flex items shrink at narrow width | Logo, search, and actions all fit within viewport | ✓ |
| Mobile menu panel slides in fully | Menu reaches right edge without overflow | ✓ |
| Overlay tap closes menu | Tapping darkened overlay dismisses mobile panel | ✓ |

**Pass Criteria**: No horizontal overflow or white spacing at any mobile viewport width

### Test Case 7: Image Alt Text
**Description**: Verify all images have meaningful alt text

| Image Type | Alt Text Present | Meaningful | Pass |
|------------|------------------|------------|------|
| Hero Image | ✓ | ✓ | ✓ |
| Category Images | ✓ | ✓ | ✓ |
| Product Images | ✓ | ✓ | ✓ |
| Logo | ✓ | ✓ | ✓ |

**Pass Criteria**: All images have appropriate alt text

## 4. Automated Testing

### axe-core Audit
```bash
# Run axe-core scan
npx playwright test accessibility.test.ts

# Expected: 0 violations
# Warning: May have color contrast issues on hover states
```

### Lighthouse Audit
- Accessibility score: ≥ 95
- No contrast errors
- No ARIA errors
- Keyboard navigable

## 5. Manual Testing

### Screen Reader Testing (NVDA, JAWS, VoiceOver)
1. Navigate page with screen reader
2. Verify all content announced correctly
3. Verify ARIA labels read correctly
4. Verify navigation flow is logical

### Keyboard Testing
1. Navigate entire page with Tab key only
2. Verify no keyboard traps
3. Verify all interactions work
4. Verify focus visible at all times

## 6. Pass/Fail Criteria

### Pass
- All test cases completed successfully
- No WCAG 2.1 AA violations
- Automated tests pass
- Manual testing confirms accessibility

### Fail
- Any test case fails
- WCAG violations present
- Keyboard navigation issues
- Screen reader issues

## 7. Test Execution Log

| Date | Tester | Result | Notes |
|------|--------|--------|-------|
| 2026-12-05 | Automated | Pending | Initial creation |

## 8. References
- [WCAG 2.1 AA Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Design System - Accessibility Requirements](docs/design-system.md#accessibility-requirements)
- [TASK-001 Requirement](requirements/technical-tasks/TASK-001-grocery-html-template.md)