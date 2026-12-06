/**
 * EmptyState Component
 * Requirement ID: TASK-001
 *
 * Display component for when no data is available
 * States: Default
 * Accessibility: ARIA live regions, role="status"
 */

import React from 'react';

interface EmptyStateProps {
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'Nothing to see here',
  message = 'We couldn\'t find anything that matches your request.',
  actionLabel,
  onAction,
  icon
}) => {
  return (
    <div
      className="flex flex-col items-center justify-center py-12 px-4 text-center"
      role="status"
      aria-live="polite"
    >
      {/* Icon/Illustration */}
      <div className="mb-6">
        {icon || (
          <svg
            className="h-16 w-16 text-border mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 12h6m-6 4h6M9 8h6M5 19a2 2 0 01-2-2V7a2 2 0 012-2h1l2 2h10a2 2 0 012 2v10a2 2 0 01-2 2H5z"
            />
          </svg>
        )}
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold text-text-primary mb-2">{title}</h3>

      {/* Message */}
      <p className="text-text-secondary mb-6 max-w-sm">{message}</p>

      {/* Action Button */}
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors duration-200"
          aria-label={actionLabel}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;