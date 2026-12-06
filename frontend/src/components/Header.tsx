/**
 * Header Component
 * Requirement ID: TASK-001
 *
 * Navigation header with logo, menu links, search, and user actions
 * States: Default, Mobile Menu Open
 * Accessibility: ARIA labels, keyboard navigation, focus management
 */

import React, { useState } from 'react';

interface NavigationItem {
  label: string;
  href: string;
  ariaLabel?: string;
}

const navigationItems: NavigationItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Categories', href: '/categories' },
  { label: 'Deals', href: '/deals' },
  { label: 'Delivery', href: '/delivery' },
  { label: 'About', href: '/about' },
];

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Bar - Mobile Header */}
      <div className="md:hidden bg-success text-white px-4 py-2 text-sm">
        <span className="font-medium">Free delivery on orders over $49</span>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8" aria-label="Main navigation">
        <nav className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="/" className="flex items-center space-x-2" aria-label="Grocery logo - Go to homepage">
            <svg
              className="h-11 w-11 text-primary"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
            <span className="text-2xl font-bold text-text-primary">Grocery</span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex space-x-8" role="menubar">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-text-secondary hover:text-primary transition-colors duration-200"
                  role="menuitem"
                  aria-label={item.ariaLabel}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Search Button */}
            <button
              type="button"
              className="p-2 text-text-secondary hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-full"
              aria-label="Open search"
              aria-expanded="false"
              aria-controls="search-panel"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m1.14-5.65A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.5 13.65z" />
              </svg>
            </button>

            {/* Cart Link */}
            <a
              href="/cart"
              className="p-2 text-text-secondary hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-full"
              aria-label="View shopping cart"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4 8H15a2 2 0 01-2 2H7a2 2 0 01-2-2V13z" />
              </svg>
              <span className="sr-only">2 items in cart</span>
              <span className="absolute top-1 right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-500 rounded-full">
                2
              </span>
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="md:hidden p-2 text-text-secondary hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-lg"
              aria-controls="mobile-menu"
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-white border-t border-border"
          role="menu"
          aria-label="Mobile navigation"
        >
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-text-primary hover:bg-surface hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                role="menuitem"
                tabIndex={-1}
                aria-label={item.ariaLabel}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;