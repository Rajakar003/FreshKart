/**
 * ProductGrid Component
 * Requirement ID: TASK-001
 *
 * Grid of product cards with sorting and filtering capabilities
 * States: Default, Loading, Empty, Error
 * Accessibility: ARIA labels, keyboard navigation, screen reader announcements
 */

import React from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number | null;
  rating: number;
  reviews: number;
  image: string;
  inStock: boolean;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <article
      className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
      aria-labelledby={`product-name-${product.id}`}
    >
      <div className="relative">
        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full aspect-square object-cover rounded-t-lg group-hover:scale-105 transition-transform duration-200"
          loading="lazy"
        />

        {/* Discount Badge */}
        {discount > 0 && (
          <span className="absolute top-2 right-2 inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold text-white bg-red-500 rounded-full">
            {discount}% off
          </span>
        )}

        {/* Out of Stock Badge */}
        {!product.inStock && (
          <span className="absolute top-2 right-2 inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold text-white bg-gray-500 rounded-full">
            Out of Stock
          </span>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col">
        <h3 id={`product-name-${product.id}`} className="font-semibold text-text-primary mb-2">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center mb-3" aria-label={`Rating: ${product.rating} out of 5 stars, based on ${product.reviews} reviews`}>
          <div className="flex text-warning" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg
                key={i}
                className="h-4 w-4"
                fill={i < Math.round(product.rating) ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11.049 2.927c.3-1.071 1.115-1.828 2.186-1.828h4.1a1 1 0 011 1v1.828a1 1 0 00.574.894l3.76 1.88a1 1 0 001.087-.407 1 1 0 00.33-1.14l-2.42-4.18a1 1 0 00-.88-.48h-4.1a1 1 0 00-1 0h-4.1a1 1 0 00-1 0H2.5a1 1 0 00-.574.894l-3.76 1.88A1 1 0 00.33 6.14a1 1 0 00-.33 1.14l2.42 4.18a1 1 0 00.88.48h4.1a1 1 0 011-.001z"
                />
              </svg>
            ))}
          </div>
          <span className="ml-2 text-sm text-text-secondary">
            {product.rating} ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-lg font-bold text-text-primary">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-text-secondary line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          type="button"
          disabled={!product.inStock}
          className={`w-full py-2 px-4 rounded-lg font-medium transition-colors duration-200 ${
            product.inStock
              ? 'bg-primary text-white hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2'
              : 'bg-border text-text-secondary cursor-not-allowed'
          }`}
          aria-label={product.inStock ? `Add ${product.name} to cart` : `${product.name} is out of stock`}
        >
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </article>
  );
};

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  error?: string;
  title?: string;
}

const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  loading = false,
  error,
  title = 'Featured Products'
}) => {
  if (loading) {
    return (
      <section aria-label="Products">
        <h2 className="text-3xl font-bold mb-6 text-center">{title}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-border rounded-lg h-48 mb-4" />
              <div className="h-4 bg-border rounded mb-2" />
              <div className="h-4 bg-border rounded mb-2" />
              <div className="h-6 bg-border rounded" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section aria-label="Products" className="text-center py-8" role="alert" aria-live="polite">
        <p className="text-text-secondary">Unable to load products. Please try again.</p>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <section aria-label="Products" className="text-center py-8" role="status" aria-live="polite">
        <p className="text-text-secondary">No products found</p>
      </section>
    );
  }

  return (
    <section aria-label={title}>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;