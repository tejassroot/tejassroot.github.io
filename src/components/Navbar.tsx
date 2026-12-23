import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, FileText, Download } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
}

const navLinks = [
  { name: 'Recognition', href: '#achievements' },
  { name: 'About', href: '#about' },
  { name: 'Expertise', href: '#expertise' },
  { name: 'Tools', href: '#tools' },
  { name: 'Experience', href: '#experience' },
  { name: 'Credentials', href: '#certifications' },
  { name: 'Research', href: '#research' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.round((y / docHeight) * 100)) : 0);

      if (y < 220) {
        setActiveSection('hero');
        return;
      }

      const sections = navLinks.map((l) => l.href.substring(1));
      const scrollPos = y + 220;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
        <div
          className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 pointer-events-auto relative overflow-hidden ${
            isScrolled
              ? 'atelier-nav'
              : 'bg-[#09090c]/70 backdrop-blur-md border border-white/[0.07]'
          }`}
        >
          <div className="flex items-center justify-between px-4 sm:px-5 py-2.5 gap-3">
            {/* Logo: TT/ */}
            <a
              href="#hero"
              className="group flex items-center gap-3 focus:outline-none rounded-lg shrink-0"
            >
              <span className="px-2.5 py-1 rounded-lg bg-[#111115] border border-white/15 font-mono text-sm font-bold text-white group-hover:border-white/35 transition-colors">
                TT<span className="text-emerald-400">/</span>
              </span>
              <span className="hidden xl:inline-block text-xs font-medium tracking-tight text-zinc-300 group-hover:text-white transition-colors">
                Tejas Thorat
              </span>
            </a>

            {/* Desktop Nav with Animated Active Pill */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-0.5 bg-black/40 border border-white/[0.06] rounded-xl p-1"
            >
              {navLinks.map((link) => {
                const sectionId = link.href.substring(1);
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`relative px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 ${
                      isActive ? 'text-zinc-950 font-semibold' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 bg-white rounded-lg -z-10"
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </a>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-zinc-300 bg-white/[0.03] border border-white/10 hover:border-white/25 hover:text-white transition cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-zinc-400" />
                <span>Resume</span>
              </button>

              <a
                href={personalInfo.resumeUrl}
                download="Tejas_Thorat_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-zinc-950 bg-white hover:bg-zinc-200 transition font-display cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </a>
            </div>

            {/* Mobile Toggle */}
            <div className="flex sm:hidden items-center gap-2">
              <button
                type="button"
                onClick={onOpenResume}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-950 bg-white cursor-pointer"
              >
                CV
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg bg-white/[0.04] border border-white/10 text-zinc-200 hover:text-white cursor-pointer"
                aria-label="Toggle Navigation Menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Subtle Titanium/Emerald Scroll Progress Hairline */}
          <div className="h-[1px] w-full bg-white/[0.04]">
            <div
              className="h-full bg-gradient-to-r from-zinc-400 via-white to-emerald-400 transition-[width] duration-150"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden bg-[#070709]/96 backdrop-blur-xl pt-24 px-5 pb-8 flex flex-col justify-between"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="space-y-1.5 overflow-y-auto">
            <div className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 px-3 pb-2">
              Navigation
            </div>
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? 'bg-white text-zinc-950 font-semibold'
                      : 'text-zinc-300 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  <span>{link.name}</span>
                  <span className={`text-[11px] font-mono ${isActive ? 'text-zinc-600' : 'text-zinc-500'}`}>
                    {link.href}
                  </span>
                </a>
              );
            })}
          </div>

          <div className="pt-5 border-t border-white/10 space-y-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-sm font-medium text-white cursor-pointer"
            >
              <FileText className="w-4 h-4 text-zinc-300" />
              <span>Preview Resume</span>
            </button>
            <a
              href={personalInfo.resumeUrl}
              download="Tejas_Thorat_Resume.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white text-zinc-950 font-semibold text-sm cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};
