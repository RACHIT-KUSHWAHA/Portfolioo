import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#process',  label: 'Process'    },
  { href: '#projects', label: 'Thumbnails' },
  { href: '#impact',   label: 'Impact'     },
  { href: '#about',    label: 'About'      },
  { href: '#services', label: 'Services'   },
  { href: '#contact',  label: 'Contact'    },
] as const;

const SECTION_IDS = ['home', 'process', 'projects', 'impact', 'about', 'services', 'contact'];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);

      // Detect active section from bottom of viewport going up
      let found = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const { top } = el.getBoundingClientRect();
        if (top <= 140) found = id;
      }
      setActiveSection(found);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          scrolled ? 'px-3 sm:px-6 pt-4' : 'px-0 pt-0'
        }`}
      >
        <nav
          className={`mx-auto transition-all duration-500 ease-out ${
            scrolled
              ? 'max-w-7xl rounded-2xl backdrop-blur-xl bg-black/50 border border-white/10 shadow-2xl shadow-black/40'
              : 'max-w-full bg-transparent border-b border-white/8'
          }`}
        >
          <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2 group shrink-0">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-lg shadow-purple-500/30">
                R
              </div>
              <span className="font-semibold text-white text-base sm:text-lg tracking-tight transition-colors duration-200 group-hover:text-purple-400">
                BeyondRachit
              </span>
            </a>

            {/* Desktop navigation */}
            <nav className="hidden lg:flex items-center gap-1 text-sm" aria-label="Main navigation">
              {NAV_LINKS.map(({ href, label }) => {
                const sectionId = href.slice(1);
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={href}
                    href={href}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-white/10 text-white border border-white/15'
                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              {/* CTA — hidden on mobile to save space */}
              <a
                href="#contact"
                className="hidden md:inline-flex items-center px-4 py-2 rounded-lg bg-purple-600/90 hover:bg-purple-500 text-white text-sm font-medium transition-all duration-200 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 hover:scale-105"
              >
                Hire Me
              </a>

              {/* Hamburger */}
              <button
                type="button"
                className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-zinc-300 hover:text-white hover:bg-white/10 transition-all duration-200"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile menu — rendered outside header so it overlays correctly */}
      {open && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          {/* Drawer */}
          <div
            className="fixed top-0 right-0 z-50 h-full w-72 max-w-[85vw] bg-[#0d0d12] border-l border-white/10 shadow-2xl lg:hidden flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/8">
              <span className="font-semibold text-white">Menu</span>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
              {NAV_LINKS.map(({ href, label }) => {
                const sectionId = href.slice(1);
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={href}
                    href={href}
                    className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-purple-500/15 text-white border border-purple-500/25'
                        : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {label}
                  </a>
                );
              })}
            </nav>
            <div className="px-4 py-5 border-t border-white/8">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center w-full px-4 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-colors"
              >
                Hire Me
              </a>
            </div>
          </div>
        </>
      )}
    </>
  );
}

