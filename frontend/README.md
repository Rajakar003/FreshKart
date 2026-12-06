# Grocery Frontend

A responsive, accessible online grocery shopping interface built with React and Tailwind CSS.

## Requirement ID: TASK-001

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Development](#development)
- [Testing](#testing)
- [Components](#components)
- [Design System](#design-system)

## Overview

This is a sample online Grocery HTML template that demonstrates a responsive, accessible shopping interface for a grocery e-commerce application. It follows the project's design system and WCAG 2.1 AA accessibility standards.

## Tech Stack

- **React 18** - Component library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling utility
- **Vitest** - Testing framework
- **React Testing Library** - Component testing

## Project Structure

```
frontend/src/
├── components/           # Reusable UI components
│   ├── Header.tsx       # Navigation header
│   ├── HeroSection.tsx  # Promotional banner
│   ├── CategorySection.tsx # Category grid
│   ├── ProductGrid.tsx  # Product cards grid
│   ├── Footer.tsx       # Site footer
│   ├── Skeleton.tsx     # Loading states
│   ├── EmptyState.tsx   # Empty data display
│   └── ErrorState.tsx   # Error display
├── templates/           # Page templates
│   ├── GroceryTemplate.tsx # Main grocery template
│   └── GroceryTemplate.test.tsx
├── App.tsx              # App wrapper
├── main.tsx             # Entry point
├── index.css            # Global styles
├── setupTests.ts        # Test setup
├── assets/              # Static assets
├── data/                # Mock data
└── hooks/               # Custom hooks
```

## Getting Started

### Prerequisites

- Node.js 18+ or pnpm
- A web browser

### Installation

```bash
cd frontend
pnpm install
```

### Development

```bash
# Start development server
pnpm dev

# Run tests
pnpm test

# Run tests in watch mode
pnpm test -- --watch

# Run tests with coverage
pnpm test -- --coverage
```

### Build

```bash
# Build for production
pnpm build

# Preview production build
pnpm preview
```

### Lint and Format

```bash
# Check for linting issues
pnpm lint

# Format code
pnpm format
```

## Development

### Available Scripts

| Script | Description |
|--------|-------------|
| `dev` | Start development server |
| `build` | Build for production |
| `preview` | Preview production build |
| `test` | Run tests |
| `test:ui` | Run tests in UI mode |
| `lint` | Run ESLint |
| `format` | Format with Prettier |
| `type-check` | Check TypeScript types |

### Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API URL | http://localhost:3000/api/v1 |
| `VITE_APP_URL` | Frontend URL | http://localhost:5173 |

## Testing

### Running Tests

```bash
# Run all tests once
pnpm test

# Run tests in watch mode (for development)
pnpm test -- --watch

# Run tests with coverage
pnpm test -- --coverage
```

### Test Coverage

Tests cover:
- Component rendering
- Accessibility (ARIA labels, keyboard navigation)
- Responsive layouts
- User interactions
- Edge cases (empty states, error states)

## Components

### Header

Navigation header with:
- Logo and brand
- Desktop navigation links
- Mobile menu (hamburger)
- Search functionality
- Cart icon with badge
- User menu

**States**: Default, Mobile Menu Open

### HeroSection

Full-width promotional banner with:
- Background image (with overlay)
- Headline and subheadline
- Call-to-action button

**States**: Default, Loading, Error

### CategorySection

Grid of product categories with:
- Category images
- Category names
- Item count badges

**States**: Default, Loading, Error, Empty

### ProductGrid

Grid of product cards with:
- Product images
- Product names
- Prices (with original price strikethrough)
- Ratings and review counts
- Add to Cart buttons

**States**: Default, Loading, Error, Empty

### Footer

Site footer with:
- Logo and brand
- Quick links
- Newsletter signup form
- Social media icons
- Copyright

**States**: Default

### Skeleton

Loading state placeholders for:
- Text
- Images
- Cards
- Circles

### EmptyState

Display component for when no data is available.

### ErrorState

Display component for errors with retry option.

## Design System

This project follows the design system defined in [`docs/design-system.md`](../docs/design-system.md).

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | #3b82f6 | Primary actions, buttons |
| `--color-success` | #22c55e | Success messages, sale prices |
| `--color-error` | #ef4444 | Error messages |
| `--color-background` | #ffffff | Page background |
| `--color-surface` | #f8fafc | Section backgrounds |

### Typography

- **Font Family**: Inter
- **Base Size**: 16px
- **Line Height**: 1.5

### Breakpoints

| Size | Width |
|------|-------|
| Mobile | 0-767px |
| Tablet | 768-1023px |
| Desktop | 1024px+ |

### Accessibility

- WCAG 2.1 AA compliant
- Minimum 4.5:1 color contrast
- Keyboard navigable
- ARIA labels for all interactive elements
- Visible focus indicators

## Browser Support

- Chrome 100+
- Firefox 95+
- Safari 15+
- Edge 100+

## License

This project is part of the Grocery application infrastructure.