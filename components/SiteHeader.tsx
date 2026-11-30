'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROPERTY } from '@/lib/property-data';

const NAV_LINKS = [
  { href: '#overview', label: 'Overview' },
  { href: '#survey', label: 'Survey Map' },
  { href: '#connectivity', label: 'Connectivity' },
  { href: '#development', label: 'Development' },
];

export default function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 h-16 bg-slate-50/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#overview"
          className="font-serif text-xl font-semibold tracking-tight text-[#0B1320] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B48327]"
        >
          {PROPERTY.brandName}
        </a>

        {/* Zone 2: 4 clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 whitespace-nowrap shrink-0 text-slate-600 hover:text-[#0B1320] transition-colors duration-150 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B48327]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#inquire"
            className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#0B1320] px-4 py-2 text-xs sm:text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#1A283D] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48327]"
          >
            Schedule Visit
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0B1320] hover:bg-slate-100 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48327]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="md:hidden border-b border-slate-200 bg-white px-5 py-4 shadow-sm"
          >
            <div className="flex flex-col divide-y divide-slate-100">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center text-base font-medium text-[#0B1320] hover:text-[#9A6E1E] transition-colors duration-150"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PROPERTY.contact.telHref}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-between pt-2 text-sm font-mono tabular-nums text-[#9A6E1E] font-medium"
              >
                <span>Direct Call</span>
                <span>{PROPERTY.contact.phoneDisplay}</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
