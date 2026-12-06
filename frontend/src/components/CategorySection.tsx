/**
 * CategorySection Component
 * Requirement ID: TASK-001
 *
 * Grid of product categories with images and item counts
 * States: Default, Loading, Empty
 * Accessibility: ARIA labels, keyboard navigation, focus management
 */

import React from 'react';

interface Category {
  id: number;
  name: string;
  image: string;
  itemCount: number;
}

interface CategorySectionProps {
  categories: Category[];
  loading?: boolean;
  error?: string;
}

const CategoryCard: React.FC<{ category: Category }> = ({ category }) => {
  return (
    <a
      href={`/category/${category.id}`}
      className="group relative rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
      aria-label={`${category.name}, ${category.itemCount} items`}
    >
      <div className="aspect-square bg-surface relative overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-lg font-semibold">{category.name}</h3>
          <p className="text-sm opacity-90">{category.itemCount} items</p>
        </div>
      </div>
    </a>
  );
};

const CategorySection: React.FC<CategorySectionProps> = ({
  categories,
  loading = false,
  error
}) => {
  if (loading) {
    return (
      <section className="py-16 px-4 md:px-6 lg:px-8" aria-label="Product categories">
        <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-square bg-border rounded-lg" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 px-4 md:px-6 lg:px-8" aria-label="Product categories">
        <h2 className="text-3xl font-bold text-center mb-6">Shop by Category</h2>
        <div className="text-center py-8" role="alert" aria-live="polite">
          <p className="text-text-secondary">Unable to load categories. Please try again.</p>
        </div>
      </section>
    );
  }

  if (categories.length === 0) {
    return (
      <section className="py-16 px-4 md:px-6 lg:px-8" aria-label="Product categories">
        <h2 className="text-3xl font-bold text-center mb-6">Shop by Category</h2>
        <div className="text-center py-8" role="status" aria-live="polite">
          <p className="text-text-secondary">No categories available</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-4 md:px-6 lg:px-8 bg-white" aria-label="Product categories">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;