/**
 * Grocery Online Template
 * Requirement ID: TASK-001
 *
 * A responsive, accessible grocery e-commerce interface template
 * following the design system in docs/design-system.md
 */

import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import CategorySection from '../components/CategorySection';
import ProductGrid from '../components/ProductGrid';
import Footer from '../components/Footer';

// Sample data for demonstration (would typically come from API)
const mockCategories = [
  { id: 1, name: 'Fruits & Vegetables', image: '/assets/images/categories/fruits-vegetables.svg', itemCount: 120 },
  { id: 2, name: 'Dairy & Eggs', image: '/assets/images/categories/dairy-eggs.svg', itemCount: 85 },
  { id: 3, name: 'Meat & Seafood', image: '/assets/images/categories/household.svg', itemCount: 60 },
  { id: 4, name: 'Bakery', image: '/assets/images/categories/bakery.svg', itemCount: 45 },
  { id: 5, name: 'Beverages', image: '/assets/images/categories/beverages.svg', itemCount: 75 },
  { id: 6, name: 'Snacks', image: '/assets/images/categories/snacks.svg', itemCount: 95 },
];

const mockFeaturedProducts = [
  {
    id: 1,
    name: 'Organic Red Apples',
    price: 4.99,
    originalPrice: 5.99,
    rating: 4.5,
    reviews: 128,
    image: '/assets/images/products/red_apples.svg',
    inStock: true
  },
  {
    id: 2,
    name: 'Free Range Eggs (12 pack)',
    price: 6.49,
    originalPrice: 7.99,
    rating: 4.8,
    reviews: 89,
    image: '/assets/images/products/eggs.svg',
    inStock: true
  },
  {
    id: 3,
    name: 'Fresh Basil Bundle',
    price: 3.99,
    originalPrice: null,
    rating: 4.7,
    reviews: 56,
    image: '/assets/images/products/basil.svg',
    inStock: true
  },
  {
    id: 4,
    name: 'Greek Yogurt (500g)',
    price: 5.29,
    originalPrice: 6.49,
    rating: 4.6,
    reviews: 142,
    image: '/assets/images/products/greek_yogurt.svg',
    inStock: false
  },
];

const GroceryTemplate: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col">
      {/* Header - Required for navigation */}
      <Header />

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section - Promotional banner */}
        <HeroSection
          title="Fresh Produce, Delivered"
          subtitle="Get farm-fresh groceries delivered to your doorstep"
          ctaText="Shop Now"
          ctaUrl="/shop"
          backgroundImage="/assets/images/hero/hero-bg.svg"
        />

        {/* Category Section - Browse by category */}
        <CategorySection categories={mockCategories} />

        {/* Featured Products Section */}
        <section className="py-16 px-4 md:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-semibold mb-6 text-center">
              Featured Products
            </h2>
            <ProductGrid products={mockFeaturedProducts} />
          </div>
        </section>

        {/* Special Offers Section */}
        <section className="py-16 px-4 md:px-6 lg:px-8 bg-surface">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-semibold mb-6 text-center">
              This Week's Specials
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <h3 className="text-xl font-semibold mb-2">Organic Bananas</h3>
                <p className="text-2xl font-bold text-success mb-2">$0.99/lb</p>
                <p className="text-text-secondary">Mon-Fri Only</p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <h3 className="text-xl font-semibold mb-2">Chicken Breast</h3>
                <p className="text-2xl font-bold text-success mb-2">$4.99/lb</p>
                <p className="text-text-secondary">Organic, Free Range</p>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <h3 className="text-xl font-semibold mb-2">Blueberries</h3>
                <p className="text-2xl font-bold text-success mb-2">$3.49/pint</p>
                <p className="text-text-secondary">Fresh & Frozen</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer - Site links and information */}
      <Footer />
    </div>
  );
};

export default GroceryTemplate;