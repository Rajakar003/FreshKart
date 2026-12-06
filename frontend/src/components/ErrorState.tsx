/**
 * ErrorState Component
 * Requirement ID: TASK-001
 *
 * Display component for when an error occurs
 * States: Default, Retrying
 * Accessibility: ARIA live regions, role="alert", error announcements
 */

import React from 'react';

interface ErrorStateProps {
  message?: string;
  retry?: () => void;
  retryLabel?: string;
  loading?: boolean;
}

const ErrorState: React.FC<ErrorStateProps> = ({
  message = 'Something went wrong',
  retry,
  retryLabel = 'Try again',
  loading = false
}) => {
  return (
    <div
      className="flex flex-col items-center justify-center py-12 px-4 text-center"
      role="alert"
      aria-live="assertive"
    >
      {/* Error Icon */}
      <div className="mb-6">
        <svg
          className="h-16 w-16 text-error mx-auto"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold text-text-primary mb-2">
        {loading ? 'Retrying...' : 'Oops, something went wrong'}
      </h3>

      {/* Message */}
      <p className="text-text-secondary mb-6 max-w-sm">{message}</p>

      {/* Retry Button */}
      {retry && (
        <button
          onClick={retry}
          disabled={loading}
          className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label={loading ? 'Retrying...' : retryLabel}
        >
          {loading ? 'Retrying...' : retryLabel}
        </button>
      )}
    </div>
  );
};

export default ErrorState;