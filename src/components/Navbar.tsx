import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { EventsByAqsaLogo } from './EventsByAqsaLogo';
import { LanguageSwitcher } from './LanguageSwitcher';

export const Navbar: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#experiences', label: t.nav.experiences },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#planner', label: t.nav.planner },
    { href: '#packages', label: t.nav.packages },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#FAF7F0]/90 backdrop-blur-md border-[#C6A46A]/45 shadow-sm'
          : 'bg-[#FAF7F0]/95 border-[#E9DFD0]'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4 xl:gap-6">
        {/* Zone 1: Brand Logo */}
        <a
          href="#home"
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-[#C6A46A]"
          aria-label="Events by Aqsa Home"
        >
          <EventsByAqsaLogo variant="navbar" />
        </a>

        {/* Zone 2: Horizontal Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5 2xl:gap-7"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-[13px] font-medium tracking-[0.06em] uppercase text-[#28201E] hover:text-[#541C32] transition-colors whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-[#C6A46A]"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 w-full h-[1px] bg-[#C6A46A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher & Primary CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <LanguageSwitcher compact />
          <a
            href="#planner"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium uppercase tracking-[0.1em] bg-[#541C32] text-[#FFFDF8] border border-[#541C32] hover:bg-[#702A42] hover:border-[#C6A46A] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C6A46A]"
          >
            {t.nav.planYourEvent}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 border border-[#C6A46A]/60 text-[#541C32] hover:bg-[#541C32] hover:text-[#FFFDF8] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="xl:hidden overflow-hidden bg-[#FAF7F0] border-t border-[#C6A46A]/35"
          >
            <nav
              aria-label="Mobile navigation"
              className={`max-w-[1320px] mx-auto px-6 py-5 flex flex-col gap-3 ${
                isRTL ? 'text-right' : 'text-left'
              }`}
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="py-2 text-sm font-medium tracking-[0.08em] uppercase text-[#28201E] hover:text-[#541C32] border-b border-[#E9DFD0]/70 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#planner"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#planner');
                }}
                className="mt-2 inline-flex items-center justify-center px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] bg-[#541C32] text-[#FFFDF8] hover:bg-[#702A42] transition-colors"
              >
                {t.nav.planYourEvent}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
