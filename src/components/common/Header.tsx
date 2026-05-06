'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface HeaderProps {
  className?: string;
}

const Header = ({ className = '' }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

  const primaryNavItems = [
    { label: 'Home', href: '/homepage', icon: 'HomeIcon' },
    { label: 'Current Conditions', href: '/current-conditions-hub', icon: 'CloudIcon' },
    { label: 'Forecast', href: '/forecast-intelligence', icon: 'CalendarIcon' },
    { label: 'Agricultural Advisory', href: '/agricultural-advisory', icon: 'SparklesIcon' },
  ];

  const secondaryNavItems = [
    { label: 'Historical Data', href: '/historical-data-center', icon: 'ChartBarIcon' },
    { label: 'Station Info', href: '/station-information', icon: 'InformationCircleIcon' },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setIsMoreMenuOpen(false);
  };

  const toggleMoreMenu = () => {
    setIsMoreMenuOpen(!isMoreMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsMoreMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-card shadow-md ${className}`}>
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        <Link href="/homepage" className="flex items-center gap-3" onClick={closeMobileMenu}>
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
            <span className="text-lg font-headline font-bold text-foreground leading-tight">
              Ariviyal Weather Hub
            </span>
            <span className="text-xs font-body text-muted-foreground leading-tight">
              Scientific Weather Intelligence
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {primaryNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-all duration-300"
            >
              <Icon name={item.icon as any} size={18} variant="outline" />
              <span>{item.label}</span>
            </Link>
          ))}

          <div className="relative">
            <button
              onClick={toggleMoreMenu}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-all duration-300"
            >
              <Icon name="EllipsisHorizontalIcon" size={18} variant="outline" />
              <span>More</span>
              <Icon
                name="ChevronDownIcon"
                size={16}
                variant="outline"
                className={`transition-transform duration-300 ${isMoreMenuOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {isMoreMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setIsMoreMenuOpen(false)}
                />
                <div className="absolute right-0 top-full mt-2 w-56 bg-card rounded-lg shadow-lg border border-border z-50">
                  {secondaryNavItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMoreMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-muted transition-all duration-300 first:rounded-t-lg last:rounded-b-lg"
                    >
                      <Icon name={item.icon as any} size={18} variant="outline" />
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </nav>

        <button
          onClick={toggleMobileMenu}
          className="lg:hidden p-2 text-foreground hover:text-primary hover:bg-muted rounded-md transition-all duration-300"
          aria-label="Toggle mobile menu"
        >
          <Icon
            name={isMobileMenuOpen ? 'XMarkIcon' : 'Bars3Icon'}
            size={24}
            variant="outline"
          />
        </button>
      </div>

      {isMobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-background z-40 lg:hidden"
            onClick={closeMobileMenu}
          />
          <nav className="fixed top-16 left-0 right-0 bg-card shadow-lg border-t border-border z-50 lg:hidden max-h-[calc(100vh-4rem)] overflow-y-auto">
            <div className="py-2">
              {primaryNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="flex items-center gap-3 px-6 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-muted transition-all duration-300"
                >
                  <Icon name={item.icon as any} size={20} variant="outline" />
                  <span>{item.label}</span>
                </Link>
              ))}

              <div className="my-2 mx-6 border-t border-border" />

              {secondaryNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="flex items-center gap-3 px-6 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-muted transition-all duration-300"
                >
                  <Icon name={item.icon as any} size={20} variant="outline" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </nav>
        </>
      )}
    </header>
  );
};

export default Header;