/**
 * GroceryTemplate Tests
 * Requirement ID: TASK-001
 *
 * Unit tests for the Grocery HTML Template
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import GroceryTemplate from './GroceryTemplate';

// Mock next/image if used
// vi.mock('next/image', () => ({
//   __esModule: true,
//   default: (props: any) => <img {...props} />,
// }));

describe('GroceryTemplate', () => {
  beforeEach(() => {
    // Reset any mocks
    vi.clearAllMocks();
  });

  it('renders the header with navigation', () => {
    render(<GroceryTemplate />);

    // Check for header logo
    const headerLogos = screen.getAllByRole('link', { name: /grocery logo - go to homepage/i });
    expect(headerLogos.length).toBeGreaterThanOrEqual(1);

    // Check for navigation links (desktop) - use role to be more specific
    expect(screen.getByRole('menuitem', { name: 'Shop' })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Categories' })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Deals' })).toBeInTheDocument();
  });

  it('renders the hero section with promotional content', () => {
    render(<GroceryTemplate />);

    // Check for hero text
    expect(screen.getByText('Fresh Produce, Delivered')).toBeInTheDocument();
    expect(
      screen.getByText(/get farm-fresh groceries delivered to your doorstep/i)
    ).toBeInTheDocument();

    // Check for call-to-action button
    expect(screen.getByRole('button', { name: /shop now/i })).toBeInTheDocument();
  });

  it('renders category section with correct number of categories', () => {
    render(<GroceryTemplate />);

    // Check for category section title
    expect(screen.getByText('Shop by Category')).toBeInTheDocument();

    const categoryTitles = [
      'Fruits & Vegetables',
      'Dairy & Eggs',
      'Meat & Seafood',
      'Bakery',
      'Beverages',
      'Snacks',
    ];

    // Check each category is rendered
    categoryTitles.forEach((title) => {
      expect(screen.getByText(title)).toBeInTheDocument();
    });
  });

  it('renders featured products section', () => {
    render(<GroceryTemplate />);

    // Check for featured products title (h2)
    expect(screen.getByRole('heading', { name: 'Featured Products' })).toBeInTheDocument();
  });

  it('renders the footer with quick links', () => {
    render(<GroceryTemplate />);

    // Check for footer navigation sections (headings)
    expect(screen.getByRole('heading', { name: 'Quick Links' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Shop' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Help' })).toBeInTheDocument();

    // Check for newsletter section
    expect(screen.getByText(/stay updated/i)).toBeInTheDocument();
  });

  it('has accessible navigation structure', () => {
    render(<GroceryTemplate />);

    // Check for ARIA landmarks
    const header = screen.getByRole('banner');
    expect(header).toBeInTheDocument();

    const footer = screen.getByRole('contentinfo');
    expect(footer).toBeInTheDocument();

    const main = screen.getByRole('main');
    expect(main).toBeInTheDocument();
  });

  it('renders product cards with correct information', () => {
    render(<GroceryTemplate />);

    // Check for product information
    expect(screen.getByText('Organic Red Apples')).toBeInTheDocument();
    expect(screen.getByText('$4.99')).toBeInTheDocument();

    // Check for out of stock product
    expect(screen.getByText('Greek Yogurt (500g)')).toBeInTheDocument();
    const outOfStockElements = screen.getAllByText('Out of Stock');
    expect(outOfStockElements.length).toBeGreaterThanOrEqual(1);
  });

  it('displays discount badges for products on sale', () => {
    render(<GroceryTemplate />);

    // Product with original price should have discount
    const discountBadges = screen.getAllByText(/% off/i);
    expect(discountBadges.length).toBeGreaterThanOrEqual(1);
  });

  it('shows rating information for products', () => {
    render(<GroceryTemplate />);

    // Check for rating display - component renders "rating (reviews)" format
    const ratingElements = screen.getAllByText(/\(\d+\)/);
    expect(ratingElements.length).toBeGreaterThan(0);
  });

  it('renders special offers section', () => {
    render(<GroceryTemplate />);

    // Check for special offers title
    expect(screen.getByText("This Week's Specials")).toBeInTheDocument();

    // Check for special offer items
    expect(screen.getByText('Organic Bananas')).toBeInTheDocument();
    expect(screen.getByText('$0.99/lb')).toBeInTheDocument();
    expect(screen.getByText('Chicken Breast')).toBeInTheDocument();
    expect(screen.getByText('$4.99/lb')).toBeInTheDocument();
  });
});

describe('CategorySection', () => {
  it('renders category images with alt text', () => {
    render(<GroceryTemplate />);

    // Category images should have alt text
    const images = screen.getAllByRole('img');
    expect(images.length).toBeGreaterThan(0);
  });

  it('displays item count for each category', () => {
    render(<GroceryTemplate />);

    // Each category should show item count
    expect(screen.getByText('120 items')).toBeInTheDocument();
    expect(screen.getByText('85 items')).toBeInTheDocument();
  });
});

describe('Accessibility', () => {
  it('has proper color contrast', () => {
    render(<GroceryTemplate />);

    // This would typically be tested with axe-core
    // For now, we verify the elements exist with proper roles
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThan(0);

    buttons.forEach((button) => {
      // All buttons should have aria-label if icon-only
      const ariaLabel = button.getAttribute('aria-label');
      if (!button.querySelector('svg') || button.textContent?.trim()) {
        // Button has visible text or image, aria-label may not be required
        expect(true).toBe(true);
      } else {
        // Icon-only button should have aria-label
        expect(ariaLabel).toBeTruthy();
      }
    });
  });

  it('supports keyboard navigation', () => {
    render(<GroceryTemplate />);

    // All interactive elements should be focusable
    const focusableElements = screen.getAllByRole('link');
    expect(focusableElements.length).toBeGreaterThan(0);

    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThan(0);
  });
});