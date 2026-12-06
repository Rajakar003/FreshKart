# Design System

## Overview

Design system for consistent UI/UX across the application.

## Design Tokens

### Colors
```css
/* Primary */
--color-primary: #3b82f6;  /* Blue 500 */
--color-primary-dark: #2563eb; /* Blue 600 */
--color-primary-light: #93c5fd; /* Blue 200 */

/* Neutral */
--color-background: #ffffff;
--color-surface: #f8fafc;
--color-border: #e2e8f0;
--color-text-primary: #1e293b;
--color-text-secondary: #64748b;

/* Status */
--color-success: #22c55e;
--color-warning: #f59e0b;
--color-error: #ef4444;
```

### Typography
```css
--font-family: 'Inter', sans-serif;
--font-size-sm: 0.875rem;    /* 14px */
--font-size-base: 1rem;     /* 16px */
--font-size-lg: 1.125rem;   /* 18px */
--font-size-xl: 1.25rem;   /* 20px */
--font-size-2xl: 1.5rem;   /* 24px */

--font-weight-regular: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
```

### Spacing
```css
--spacing-0: 0;
--spacing-1: 0.25rem;   /* 4px */
--spacing-2: 0.5rem;    /* 8px */
--spacing-3: 0.75rem;   /* 12px */
--spacing-4: 1rem;      /* 16px */
--spacing-5: 1.25rem;   /* 20px */
--spacing-6: 1.5rem;   /* 24px */
```

### Breakpoints
```css
--breakpoint-mobile: 768px;
--breakpoint-tablet: 1024px;
--breakpoint-desktop: 1280px;
```

## Components

### Button
```tsx
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

// States: default, hover, focus, active, disabled, loading
```

### Input
```tsx
interface InputProps {
  type?: string;
  placeholder?: string;
  value?: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

// States: default, focus, error, disabled, required indicator
```

### Card
```tsx
interface CardProps {
  title?: string;
  subtitle?: string;
  footer?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}
```

## Layout Constants

| Breakpoint | Width | Columns |
|------------|-------|---------|
| Mobile | 0-767px | 4 |
| Tablet | 768-1023px | 8 |
| Desktop | 1024px+ | 12 |

## Spacing Scale

| Scale | Mobile | Tablet | Desktop |
|-------|--------|--------|---------|
| xs | 4px | 4px | 4px |
| sm | 8px | 8px | 8px |
| md | 16px | 16px | 16px |
| lg | 24px | 24px | 24px |
| xl | 32px | 32px | 32px |
| xxl | 48px | 48px | 48px |

## Accessibility Requirements

- WCAG 2.1 AA compliance
- Minimum color contrast ratio: 4.5:1
- Keyboard navigation support
- Focus indicators visible
- ARIA labels for custom components
- Semantic HTML structure

## Component States

Every interactive component must support:
1. **Default** - Initial state
2. **Hover** - Mouse over state
3. **Focus** - Keyboard focused (visible outline)
4. **Active** - Mouse click/keypress state
5. **Disabled** - Non-interactive state
6. **Loading** - Async operation in progress
7. **Error** - Validation or submission error

## Design Decisions Log

| Decision | Date | Rationale |
|----------|------|-----------|
| Tailwind CSS | 2024-01-01 | Utility-first, consistent with requirements |
| Inter font | 2024-01-01 | Modern, readable, good fallback |
| Mobile-first | 2024-01-01 | Responsive design approach |
| Grocery Template Colors | 2026-12-05 | Added green accent for food/grocery context |
| Grocery Template Components | 2026-12-05 | Added Header, Hero Section, Category Card, Product Card, Footer |

When making new design decisions, add to this document and update the log.

---

## Grocery Template Specifications

### Requirement ID: TASK-001

### Extended Color Palette for Grocery Theme
```css
/* Grocery-specific colors */
--color-grocery-accent: #22c55e;  /* Green 500 - success/verification */
--color-grocery-secondary: #64748b; /* Gray 500 - secondary text */
--color-grocery-background: #f8fafc; /* Slate 50 - page background */
--color-grocery-card-bg: #ffffff; /* White - card background */
--color-grocery-border: #e2e8f0; /* Gray 200 - borders */
--color-grocery-primary-hover: #2563eb; /* Blue 600 - hover states */
```

### Typography Scale for Grocery
| Level | Mobile | Tablet | Desktop | Usage |
|-------|--------|--------|---------|-------|
| h1 | 1.875rem (30px) | 2.25rem (36px) | 2.5rem (40px) | Page titles, hero headlines |
| h2 | 1.5rem (24px) | 1.75rem (28px) | 2rem (32px) | Section headers |
| h3 | 1.25rem (20px) | 1.375rem (22px) | 1.5rem (24px) | Card titles |
| body | 1rem (16px) | 1rem (16px) | 1rem (16px) | Paragraph text |
| small | 0.875rem (14px) | 0.875rem (14px) | 0.875rem (14px) | Captions, metadata |

### Grid System
```
Mobile (0-767px): 4 columns, max-w-sm container
Tablet (768-1023px): 8 columns, max-w-lg container
Desktop (1024px+): 12 columns, max-w-7xl container
```

---

## Components

### Header

```tsx
interface HeaderProps {
  logo: {
    alt: string;
    src: string;
  };
  navigationLinks: Array<{
    label: string;
    href: string;
  }>;
  searchPlaceholder?: string;
  cartItemCount?: number;
  onSearch: (query: string) => void;
  onCartClick: () => void;
  onMobileMenuToggle: () => void;
}

// States: default, scrolled, mobile-open, search-focused
// Accessibility: role="navigation", aria-label="Main navigation"
```

#### Header States

| State | Appearance | Behavior |
|-------|------------|----------|
| Default | Transparent background, solid text | Static position |
| Scrolled | Semi-transparent background, shadow | Appears after scroll |
| Mobile Open | Full-screen overlay | Mobile menu active |
| Search Focused | Expanded search bar | Input focused |

#### Header Desktop Layout (1024px+)
```
[Logo] [Nav Links] [Search Bar] [Cart Icon (badge)] [User Menu]
Spacing: Container max-w-7xl, px-6 lg:px-8
```

#### Header Tablet Layout (768px-1023px)
```
[Logo] [Hamburger] [Search Bar] [Cart Icon (badge)]
Spacing: Container max-w-lg, px-4
```

#### Header Mobile Layout (0-767px)
```
[Logo] [Hamburger]
Search: Full-width overlay or modal
Cart: Badge on icon
```

---

### Hero Section

```tsx
interface HeroSectionProps {
  backgroundImage: string;
  backgroundAlt: string;
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaHref: string;
  discount?: string;
}

// States: default, loading, error
// Accessibility: role="region", aria-label="Promotional banner"
```

#### Hero States

| State | Appearance | Behavior |
|-------|------------|----------|
| Default | Full-width background image, overlay, text, CTA | Static display |
| Loading | Skeleton with gradient animation | Data fetching |
| Error | Placeholder image, error message | Image load failed |

#### Hero Content Overlay
```
Overlay: bg-black/50 (semi-transparent)
Headline: text-3xl md:text-4xl lg:text-5xl font-bold text-white
Subheadline: text-lg md:text-xl text-white/90 mt-2 mb-6
CTA: Primary button with white text
```

---

### Category Card

```tsx
interface CategoryCardProps {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  itemCount?: number;
  onClick: () => void;
}

// States: default, hover, focus, loading
// Accessibility: role="button", tabIndex=0, aria-label="View {name}"
```

#### Category Card States

| State | Appearance | Behavior |
|-------|------------|----------|
| Default | Image top, name bottom, background white | Normal display |
| Hover | Image opacity-90, shadow-lg, scale-105 | Transform transition |
| Focus | Ring-2 ring-offset-2 ring-primary | Visible outline |
| Loading | Skeleton with animated gradient | Async image load |

#### Category Card Layout
```
Card container: bg-white rounded-lg overflow-hidden
Image: w-full aspect-[4/3] object-cover
Name: p-3 font-medium text-center
Count: text-sm text-gray-500 mb-2 (optional)
```

---

### Product Card

```tsx
interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  imageAlt: string;
  rating?: number;
  onAddToCart: (id: string) => void;
  onCardClick: () => void;
}

// States: default, hover, focus, loading, out-of-stock
// Accessibility: role="button", aria-label="Add {name} to cart"
```

#### Product Card States

| State | Appearance | Behavior |
|-------|------------|----------|
| Default | Image, name, price, rating, button | Normal display |
| Hover | Shadow-lg, button opacity-90 | Smooth transition |
| Focus | Outline ring-2 ring-primary | Visible focus indicator |
| Loading | Skeleton with pulse animation | Image/data fetching |
| Out of Stock | Strikethrough price, disabled button | Button disabled |

#### Product Card Layout (Mobile)
```
Card: bg-white rounded-lg overflow-hidden
Image: w-full aspect-square object-cover
Content: p-3
Name: font-medium text-sm line-clamp-2
Price: font-semibold text-primary mt-1
Rating: text-xs text-yellow-400 mt-1
Button: mt-2 w-full btn-primary
```

#### Product Card Layout (Desktop)
```
Card: flex flex-col h-full
Image: w-24 h-24 object-cover rounded
Content: flex-1 p-3 flex flex-col
```

---

### Footer

```tsx
interface FooterProps {
  logo: {
    alt: string;
    src: string;
  };
  newsletterLabel: string;
  newsletterPlaceholder: string;
  quickLinks: Array<{
    label: string;
    href: string;
  }>;
  socialLinks: Array<{
    label: string;
    href: string;
    icon: string;
  }>;
}

// States: default
// Accessibility: role="contentinfo", aria-label="Site footer"
```

#### Footer Layout (Desktop - 1024px+)
```
Grid: 4 columns
Col 1: Logo + Newsletter signup
Col 2: Quick Links (about)
Col 3: Quick Links (services)
Col 4: Social Icons
Padding: py-12 px-6 lg:px-8
```

#### Footer Layout (Mobile - 0-767px)
```
Stacked: 4 sections
Spacing: space-y-8
Newsletter: Full-width form
Social Icons: Flex row, wrap
```

---

### Loading Skeleton

```tsx
interface SkeletonProps {
  variant?: 'text' | 'image' | 'card' | 'circle';
  className?: string;
}

// States: All variants show shimmer animation
// Accessibility: aria-busy="true" on container
```

#### Skeleton Variants

| Variant | Styling | Usage |
|---------|---------|-------|
| Text | h-4 bg-gray-200 rounded | Paragraphs, titles |
| Image | aspect-square bg-gray-200 rounded | Product/category images |
| Card | flex flex-col gap-2 | Complete card placeholder |
| Circle | rounded-full bg-gray-200 | Avatars, icons |

Animation: `animate-pulse` or custom shimmer with `bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200`

---

### Empty State

```tsx
interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

// States: default with illustration
// Accessibility: role="status", aria-live="polite"
```

#### Empty State Layout
```
Container: text-center py-12
Icon: mx-auto mb-4 (optional)
Title: text-xl font-semibold mb-2
Description: text-gray-600 mb-4 (optional)
Button: btn-outline (if actionLabel provided)
```

---

### Error State

```tsx
interface ErrorStateProps {
  title: string;
  description?: string;
  retryLabel?: string;
  onRetry?: () => void;
  icon?: React.ReactNode;
}

// States: default with error illustration
// Accessibility: role="alert", aria-live="assertive"
```

#### Error State Layout
```
Container: text-center py-12
Icon: mx-auto mb-4 w-12 h-12 (optional)
Title: text-lg font-semibold mb-2
Description: text-gray-600 mb-6 (optional)
Button: btn-primary (if retryLabel provided)
```

---

## Responsive Rules

### Breakpoints
```js
const breakpoints = {
  mobile: '(max-width: 767px)',
  tablet: '(min-width: 768px) and (max-width: 1023px)',
  desktop: '(min-width: 1024px)'
};
```

### Container Patterns
```
Mobile: max-w-sm mx-auto px-4
Tablet: max-w-lg mx-auto px-4
Desktop: max-w-7xl mx-auto px-6 lg:px-8
```

### Grid Patterns
```
Category Grid:
- Mobile: grid-cols-2
- Tablet: grid-cols-3
- Desktop: grid-cols-4

Product Grid:
- Mobile: grid-cols-1
- Tablet: grid-cols-2
- Desktop: grid-cols-3, lg:grid-cols-4
```

### Typography Scaling
```
Hero Headline:
- Mobile: text-2xl sm:text-3xl
- Tablet: text-3xl md:text-4xl
- Desktop: text-4xl lg:text-5xl

Section Title:
- Mobile: text-xl
- Tablet: text-2xl
- Desktop: text-3xl
```

---

## Accessibility Requirements

### WCAG 2.1 AA Compliance

#### Color Contrast (Minimum 4.5:1)
| Element | Text Color | Background |
|---------|------------|------------|
| Primary text | #1e293b | #ffffff |
| Secondary text | #64748b | #ffffff |
| Primary button | #ffffff | #3b82f6 |
| Link text | #2563eb | #ffffff |
| Error text | #dc2626 | #ffffff |

#### Keyboard Navigation
- All interactive elements must be focusable via Tab key
- Focus order must follow visual hierarchy
- Visible focus indicator (2px ring or outline)
- Escape key closes mobile menu and modals

#### ARIA Requirements
| Component | ARIA Attribute | Purpose |
|-----------|---------------|---------|
| Header nav | `aria-label="Main navigation"` | Identify navigation region |
| Search | `aria-label="Search products"` | Identify search purpose |
| Product Card | `aria-label="Add {name} to cart"` | Button purpose |
| Mobile Menu | `aria-expanded` (toggled) | Menu state |
| Hero | `aria-label="Promotional banner"` | Landmark identification |
| Loading | `aria-busy="true"` | Loading state announcement |
| Error | `role="alert"`, `aria-live="assertive"` | Error announcement |

#### Semantic HTML Structure
```
<body>
  <header role="banner">
    <nav role="navigation" aria-label="Main navigation">
    ...
  </header>
  <main role="main">
    <section role="region" aria-label="Promotional banner">
    ...
  </main>
  <footer role="contentinfo">
  ...
</footer>
</body>
```

#### Skip Links
```html
<a href="#main-content" class="sr-only focus:not-sr-only">Skip to main content</a>
```

---

## Interaction Behavior

### Global Interactions

#### Mobile Menu Toggle
1. Hamburger button click: `aria-expanded` toggles `true/false`
2. ESC key closes menu
3. Click outside closes menu
4. Transition: `duration-200 ease-out`

#### Search Interaction
1. Focus: Search bar expands to full width (mobile) or shows dropdown
2. Clear button appears when text entered
3. ESC clears search and returns focus to input
4. Enter submits search

### Header Interactions

#### Navigation Links
- Default: Text color #1e293b
- Hover: Text color #2563eb (blue-600)
- Focus: Ring-2 ring-offset-2 ring-primary
- Active: Underline or color change

#### Cart Button
- Badge shows count (0 = hidden)
- Click: Navigate to cart page
- Hover: Tooltip "View cart ({count} items)"
- Empty: Disable if count = 0

### Hero Section Interactions

#### CTA Button
- Default: btn-primary (blue background, white text)
- Hover: bg-blue-600 transform translateY(-1px)
- Focus: Ring-2 ring-blue-500
- Active: bg-blue-700

### Category Card Interactions

#### Card Click
- All cards styled as buttons
- Hover: Transform scale(1.02), shadow-lg
- Focus: Ring-2 ring-primary
- Active: Scale(1)

### Product Card Interactions

#### Add to Cart Button
```
States:
- Default: bg-primary hover:bg-primary-dark
- Hover: opacity-90, shadow
- Focus: ring-2 ring-primary
- Active: bg-primary-dark
- Disabled: opacity-50, cursor-not-allowed
```

#### Quick View Option (if implemented)
- Icon-only button
- aria-label="Quick view {product.name}"
- Shows product quick modal

---

## Grocery Template Page Structure

### Wireframe Description

```
+------------------------------------------------------------+
| HEADER                                                     |
| [Logo] [Nav: Categories, Fresh, Farm, Delivery, About]     |
| [Search] [Cart(badge)] [User(Menu)] [Mobile Hamburger]     |
+------------------------------------------------------------+
| HERO SECTION                                               |
| [Background Image with overlay]                            |
| Headline: "Fresh Produce, Delivered"                        |
| Subheadline: "Shop farm-fresh groceries straight to you" |
| [Primary CTA Button]                                       |
+------------------------------------------------------------+
| SECTION: Shop by Category                                    |
| [Category Card] [Category Card] [Category Card] [Category Card] |
| Fruits & Veggies   | Farm Fresh | bakery | Dairy & Eggs     |
+------------------------------------------------------------+
| SECTION: Featured Products                                 |
| [Product Card] [Product Card] [Product Card] [Product Card] |
| Organic Apples   | Farm Eggs   | Almond Milk | Whole Wheat    |
+------------------------------------------------------------+
| SECTION: Weekly Deals                                      |
| Deal cards with countdown timers                           |
+------------------------------------------------------------+
| FOOTER                                                     |
| [Logo + Newsletter] | About | Services | Social Icons     |
| Copyright 2026 Grocery App                                 |
+------------------------------------------------------------+
```

### Mobile Layout (Stacked)

```
[Header: Logo, Hamburger]
[Hero - Fullscreen Carousel]
[Categories - Horizontal Scroll]
[Featured Products - Single Column]
[Footer - Stacked Sections]
```

---

## Edge Cases & Error States

### Empty Product List
```
Icon: Package with question mark
Title: "No products found"
Description: "Try adjusting your search or filter"
Action: "Clear filters" button
```

### Image Loading Failure
```
Icon: Image placeholder icon
Overlay text: "Image unavailable"
Product info still visible below
```

### Long Content Handling
- Product names: line-clamp-2 with ellipsis
- Category names: line-clamp-1 with ellipsis
- Prices: Always 2 decimal places (e.g., $9.99)

### Network Errors
```
Error State Component displayed
Retry button with API call
Persistent error banner for server errors
```

---

## Tailwind CSS Utility Recommendations

### Container Patterns
```html
<div class="container mx-auto px-4">
  <!-- Mobile: px-4, Tablet: default, Desktop: xl:px-8 -->
</div>
```

### Button Patterns
```html
<!-- Primary -->
<button class="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark focus:ring-2 focus:ring-primary">

<!-- Outline -->
<button class="border border-primary text-primary px-4 py-2 rounded hover:bg-primary hover:text-white">

<!-- Ghost -->
<button class="text-primary hover:bg-primary/10 px-3 py-2 rounded">
```

### Card Patterns
```html
<div class="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
```

### Grid Patterns
```html
<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
```

---

## Design System Updates Summary

### New Components Added
1. Header - Navigation with responsive layout
2. HeroSection - Full-width promotional banner
3. CategoryCard - Category selection cards
4. ProductCard - Product display with action
5. Footer - Site footer with quick links
6. Skeleton - Loading state placeholders
7. EmptyState - No data display
8. ErrorState - Error display

### Updated Tokens
- Extended color palette for grocery theme
- Typography scale optimized for e-commerce
- Grid system for category and product layouts

### Responsive Breakpoints
- Mobile: 0-767px (4 column grid)
- Tablet: 768-1023px (8 column grid)
- Desktop: 1024px+ (12 column grid)

### Accessibility Standards
- WCAG 2.1 AA compliance documented
- ARIA attributes specified for all components
- Keyboard navigation requirements defined