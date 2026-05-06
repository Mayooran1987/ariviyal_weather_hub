'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const Footer = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentYear, setCurrentYear] = useState('');

  useEffect(() => {
    setIsHydrated(true);
    setCurrentYear(new Date()?.getFullYear()?.toString());
  }, []);

  const footerLinks = [
    {
      title: 'Weather Data',
      links: [
        { label: 'Current Conditions', href: '/current-conditions-hub' },
        { label: 'Forecast', href: '/forecast-intelligence' },
        { label: 'Historical Data', href: '/historical-data-center' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { label: 'Agricultural Advisory', href: '/agricultural-advisory' },
        { label: 'Station Info', href: '/station-information' }
      ]
    },
    {
      title: 'Connect',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Contact', href: '/contact' },
        { label: 'Privacy Policy', href: '/privacy' }
      ]
    }
  ];

  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-7 h-7"
                >
                  <path
                    d="M20 8L12 16H16V28H24V16H28L20 8Z"
                    fill="white"
                    opacity="0.9"
                  />
                  <circle cx="20" cy="32" r="2" fill="white" />
                  <path
                    d="M14 12C14 12 16 10 20 10C24 10 26 12 26 12"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-headline font-bold leading-tight">
                  Ariviyal Weather Hub
                </span>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Scientific weather intelligence for Ariviyal Nagar region. Real-time data, forecasts, and agricultural insights.
            </p>
          </div>

          {footerLinks?.map((section) => (
            <div key={section?.title}>
              <h3 className="text-sm font-headline font-bold text-white mb-4">
                {section?.title}
              </h3>
              <ul className="space-y-3">
                {section?.links?.map((link) => (
                  <li key={link?.href}>
                    <Link
                      href={link?.href}
                      className="text-sm text-white/70 hover:text-white transition-colors duration-300"
                    >
                      {link?.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/70">
              {isHydrated ? `© ${currentYear}` : '© ----'} Ariviyal Weather Hub. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <button
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
                aria-label="Facebook"
              >
                <Icon name="ShareIcon" size={20} variant="outline" />
              </button>
              <button
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
                aria-label="Twitter"
              >
                <Icon name="ShareIcon" size={20} variant="outline" />
              </button>
              <button
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
                aria-label="Instagram"
              >
                <Icon name="ShareIcon" size={20} variant="outline" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;