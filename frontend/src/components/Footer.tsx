/**
 * Footer Component
 * Requirement ID: TASK-001
 *
 * Site footer with navigation links, social media, and newsletter signup
 * States: Default, Newsletter Loading, Newsletter Success, Newsletter Error
 * Accessibility: ARIA landmarks, labels, proper heading structure
 */

import React, { useState } from 'react';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterStatus('loading');
    // Simulate API call
    setTimeout(() => {
      setNewsletterStatus('success');
      setEmail('');
    }, 1000);
  };

  const FooterLinkGroup: React.FC<{ title: string; links: { label: string; href: string }[] }> = ({ title, links }) => (
    <div>
      <h3 className="text-sm font-semibold text-text-secondary mb-3 uppercase tracking-wide">{title}</h3>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-text-secondary hover:text-primary transition-colors duration-200"
              aria-label={link.label}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  const quickLinks = [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
  ];

  const shopLinks = [
    { label: 'Shop All', href: '/shop' },
    { label: 'Featured Products', href: '/featured' },
    { label: 'Weekly Deals', href: '/deals' },
    { label: 'Gift Cards', href: '/gift-cards' },
  ];

  const helpLinks = [
    { label: 'Delivery Info', href: '/delivery' },
    { label: 'Returns', href: '/returns' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ];

  const socialLinks = [
    {
      label: 'Facebook',
      href: 'https://facebook.com',
      icon: (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 12a10 10 0 11-10-10 10 10 0 0110 10z" />
          <path d="M12 10.5a2.5 2.5 0 102.5 2.5 2.5 2.5 0 00-2.5-2.5zM15 9.5c0 1 .5 1.5 1 2h-3v-1h1c-.5.5-1 1-1 2v1h-2v-1c0-1 .5-1.5 1-2h-3v-1h4z" />
        </svg>
      )
    },
    // Add other social icons as needed
  ];

  return (
    <footer className="bg-slate-900 text-slate-200" role="contentinfo" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        {/* Top Section with Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand/Logo */}
          <div className="md:col-span-1">
            <a href="/" className="flex items-center space-x-2 mb-4" aria-label="Grocery logo - Go to homepage">
              <svg
                className="h-11 w-11 text-primary"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
              <span className="text-2xl font-bold text-white">Grocery</span>
            </a>
            <p className="text-slate-400 text-sm">
              Fresh groceries delivered to your doorstep. Quality you can trust, prices you'll love.
            </p>
          </div>

          {/* Quick Links */}
          <FooterLinkGroup title="Quick Links" links={quickLinks} />
          <FooterLinkGroup title="Shop" links={shopLinks} />
          <FooterLinkGroup title="Help" links={helpLinks} />
        </div>

        {/* Newsletter Signup */}
        <div className="bg-slate-800 rounded-lg p-6 mb-12">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-2">Stay Updated</h3>
            <p className="text-slate-400 mb-4">
              Get the latest deals and recipes delivered to your inbox
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row justify-center items-center gap-2 max-w-md mx-auto">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                type="email"
                id="newsletter-email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full px-4 py-2 rounded-lg bg-slate-700 text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary"
                aria-label="Email address for newsletter"
              />
              <button
                type="submit"
                disabled={newsletterStatus === 'loading'}
                className="w-full sm:w-auto px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Subscribe to newsletter"
              >
                {newsletterStatus === 'loading' ? 'Sending...' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-700 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Grocery. All rights reserved.
          </p>

          {/* Social Media */}
          <div className="flex space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="text-slate-400 hover:text-white transition-colors duration-200"
                aria-label={`Follow us on ${social.label}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;