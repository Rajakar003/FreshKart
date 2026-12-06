/**
 * HeroSection Component
 * Requirement ID: TASK-001
 *
 * Promotional banner with headline, subtitle, and call-to-action
 * States: Default, Loading
 * Accessibility: ARIA labels, focus management, contrast ratios
 */

import React from 'react';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaUrl: string;
  backgroundImage: string;
  altText?: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  subtitle,
  ctaText,
  ctaUrl,
  backgroundImage,
  altText = 'Grocery hero banner'
}) => {
  return (
    <section
      className="relative w-full h-64 md:h-80 lg:h-96 flex items-center justify-center overflow-hidden"
      aria-label={title}
    >
      {/* Background Image with overlay */}
      <img
        src={backgroundImage}
        alt={altText}
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto text-center px-4 md:px-6 lg:px-8 text-white">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" aria-hidden="true">
          {title}
        </h2>
        <p className="text-lg md:text-xl mb-6 opacity-90" aria-hidden="true">
          {subtitle}
        </p>
        <a
          href={ctaUrl}
          className="inline-block bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary transition-colors duration-200"
          role="button"
          aria-label={`Shop now - ${ctaText}`}
        >
          {ctaText}
        </a>
      </div>
    </section>
  );
};

export default HeroSection;