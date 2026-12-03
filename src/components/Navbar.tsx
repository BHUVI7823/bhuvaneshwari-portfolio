import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FCF9FF]/90 dark:bg-[#100D1B]/90 backdrop-blur-xl border-b border-[#E4D7F5] dark:border-[#45345D] shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4"
      >
        {/* Brand */}
        <a
          href="/#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-lg"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#A855F7] via-[#D946EF] to-[#FF805C] text-[#FFF9FF] font-display font-bold text-sm tracking-tight shadow-md shadow-[#A855F7]/25 group-hover:scale-105 transition-transform">
            BN
          </span>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-display font-bold text-[#100D1B] dark:text-[#FFF9FF] text-sm tracking-tight">
              {PROFILE.displayName}
            </span>
            <span className="text-[11px] font-medium text-[#6C5D85] dark:text-[#C8BED8]">
              Data Analyst &amp; Fabric Engineer
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-1 rounded-full px-2 py-1.5 bg-[#F4EEFF]/90 dark:bg-[#1B1530]/90 border border-[#E4D7F5] dark:border-[#45345D] backdrop-blur-md">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === '/' && activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`/#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors ${
                    isActive
                      ? 'text-[#FFF9FF]'
                      : 'text-[#4C3F63] dark:text-[#C8BED8] hover:text-[#100D1B] dark:hover:text-[#FFF9FF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#A855F7] via-[#D946EF] to-[#FF805C] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="h-10 w-10 inline-flex items-center justify-center rounded-xl border border-[#E4D7F5] dark:border-[#45345D] bg-white/90 dark:bg-[#1B1530] text-[#9333EA] dark:text-[#F5C477] hover:border-[#A855F7] dark:hover:border-[#D946EF] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFilename}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold btn-plum"
          >
            <Download className="w-3.5 h-3.5 text-[#FFF9FF]" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden h-10 w-10 inline-flex items-center justify-center rounded-xl border border-[#E4D7F5] dark:border-[#45345D] bg-white/90 dark:bg-[#1B1530] text-[#100D1B] dark:text-[#FFF9FF] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden bg-[#FCF9FF]/98 dark:bg-[#1B1530]/98 backdrop-blur-xl border-b border-[#E4D7F5] dark:border-[#45345D]"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === '/' && activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`/#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#A855F7]/15 text-[#9333EA] dark:text-[#D946EF] border border-[#A855F7]/35'
                        : 'text-[#4C3F63] dark:text-[#C8BED8] hover:bg-[#F4EEFF] dark:hover:bg-[#251D3A]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div className="pt-2">
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFilename}
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold btn-plum"
                >
                  <Download className="w-4 h-4 text-[#FFF9FF]" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
