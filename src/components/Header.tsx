import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { editorialEase } from '../motion/variants';

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#efeeea]/90 backdrop-blur-md border-b border-[#e7e5df]'
          : 'bg-[#efeeea]/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="editorial-container flex h-16 sm:h-[72px] items-center justify-between gap-4">
        {/* Left: Wordmark & Role */}
        <div className="flex items-center gap-3.5">
          <a
            href="#top"
            className="font-display text-[17px] font-medium tracking-[-0.02em] text-[#141413] transition-opacity hover:opacity-75"
          >
            {siteConfig.name}
          </a>
          <span className="hidden sm:inline text-[#9b9a95]" aria-hidden="true">
            ·
          </span>
          <span className="hidden sm:inline text-[13.5px] text-[#6b6a66]">
            Senior Full-Stack Developer
          </span>
        </div>

        {/* Right: Availability Pill + Nav */}
        <div className="flex items-center gap-6">
          {siteConfig.availability.available && (
            <a
              href="#contact"
              className="hidden lg:inline-flex items-center gap-2 rounded-full bg-[#e3f5e8] px-3 py-1 text-[12px] font-medium text-[#17642f] transition-opacity hover:opacity-90"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#1f9d4c] live-pulse" aria-hidden="true" />
              Available for select projects
            </a>
          )}

          <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-1 text-[14px] font-medium text-[#6b6a66] transition-colors duration-200 hover:text-[#141413]"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#ff5b2e] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-[#e7e5df] bg-white text-[#141413] transition-colors hover:bg-[#f4f3ef]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: editorialEase }}
            className="md:hidden overflow-hidden border-t border-[#e7e5df] bg-[#efeeea]"
          >
            <div className="editorial-container py-5 flex flex-col gap-1">
              {siteConfig.availability.available && (
                <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-[#e3f5e8] px-3 py-1 text-[12px] font-medium text-[#17642f]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1f9d4c] live-pulse" aria-hidden="true" />
                  {siteConfig.availability.status}
                </div>
              )}
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 text-[16px] font-medium text-[#141413] border-b border-[#e7e5df] last:border-b-0 transition-opacity hover:opacity-70"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
