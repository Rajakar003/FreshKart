/**
 * Skeleton Component
 * Requirement ID: TASK-001
 *
 * Loading state placeholders for various content types
 * Accessibility: ARIA live regions, role="status"
 */

import React from 'react';

interface SkeletonProps {
  variant?: 'text' | 'image' | 'card' | 'circle';
  className?: string;
  count?: number;
}

const SkeletonText: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={`animate-pulse bg-border rounded ${className}`}
    role="status"
    aria-label="Loading content"
  />
);

const SkeletonImage: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={`animate-pulse bg-border rounded ${className}`}
    role="status"
    aria-label="Loading image"
  />
);

const SkeletonCard: React.FC = () => (
  <div role="status" aria-label="Loading product card" className="bg-white rounded-lg shadow-sm animate-pulse">
    <SkeletonImage className="aspect-square rounded-t-lg" />
    <div className="p-4 space-y-3">
      <SkeletonText className="h-5" />
      <SkeletonText className="h-4" />
      <SkeletonText className="h-4 w-3/4" />
      <SkeletonText className="h-6 w-16" />
    </div>
  </div>
);

const SkeletonCircle: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={`animate-pulse bg-border rounded-full ${className}`}
    role="status"
    aria-label="Loading avatar"
  />
);

const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'text',
  className,
  count = 1
}) => {
  const renderSkeleton = () => {
    switch (variant) {
      case 'image':
        return <SkeletonImage className={className} />;
      case 'card':
        return <SkeletonCard />;
      case 'circle':
        return <SkeletonCircle className={className} />;
      case 'text':
      default:
        return <SkeletonText className={className} />;
    }
  };

  if (count > 1) {
    return (
      <div className="space-y-4">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i}>{renderSkeleton()}</div>
        ))}
      </div>
    );
  }

  return renderSkeleton();
};

export default Skeleton;