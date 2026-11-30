import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Terminal, Shield, FileText } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenTerminal?: () => void;
}

const navLinks = [
  { name: 'ABOUT', href: '#about', code: '01' },
  { name: 'EXPERIENCE', href: '#experience', code: '02' },
  { name: 'PROJECTS', href: '#projects', code: '03' },
  { name: 'METHODOLOGY', href: '#methodology', code: '04' },
  { name: 'SKILLS', href: '#skills', code: '05' },
  { name: 'RESEARCH', href: '#research', code: '06' },
  { name: 'CREDENTIALS', href: '#certifications', code: '07' },
  { name: 'CONTACT', href: '#contact', code: '08' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onOpenTerminal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['about', 'experience', 'projects', 'methodology', 'skills', 'research', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 250;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#05070a]/85 backdrop-blur-xl border-b border-cyan-500/15 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
            : 'bg-transparent py-5 sm:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">
          
          {/* Brand Monogram & Live Status */}
          <a
            href="#"
            className="group flex items-center gap-3 text-white focus:outline-none"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/40 flex items-center justify-center font-mono text-xs font-bold text-emerald-400 group-hover:border-cyan-400 group-hover:text-cyan-400 group-hover:shadow-[0_0_15px_rgba(0,255,157,0.4)] transition-all">
              TT
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-white group-hover:text-emerald-300 transition-colors">
                TEJAS THORAT
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[9px] font-mono text-neutral-400 tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00ff9d] animate-pulse"></span>
                <span>SEC // PENETRATION TESTER</span>
              </span>
            </div>
          </a>

          {/* Desktop Nav Links with Cyber HUD Brackets */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7 text-[11px] font-mono tracking-[0.18em]">
            {navLinks.map((link) => {
              const sectionId = link.href.substring(1);
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative py-1 transition-all duration-200 uppercase flex items-center gap-1 group ${
                    isActive
                      ? 'text-[#00ff9d] font-semibold drop-shadow-[0_0_8px_rgba(0,255,157,0.5)]'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <span className="text-[9px] text-neutral-600 group-hover:text-cyan-400 font-mono transition-colors">
                    {link.code}
                  </span>
                  <span>{link.name}</span>
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {onOpenTerminal && (
              <button
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-mono tracking-wider uppercase text-neutral-300 hover:text-cyan-300 bg-white/5 hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-500/40 transition-all cursor-pointer group"
                title="Launch Terminal"
              >
                <Terminal className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
                <span>TERMINAL</span>
              </button>
            )}

            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-[11px] font-mono tracking-[0.15em] uppercase font-semibold text-[#05070a] bg-gradient-to-r from-[#00ff9d] to-[#00f0ff] hover:opacity-95 transition-all shadow-[0_0_20px_-3px_rgba(0,255,157,0.5)] cursor-pointer group"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>RESUME</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2.5">
            <button
              onClick={onOpenResume}
              className="text-[10px] font-mono tracking-wider px-2.5 py-1 rounded bg-[#00ff9d]/10 text-[#00ff9d] border border-[#00ff9d]/30 font-semibold"
            >
              RESUME
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-neutral-300 hover:text-white rounded-lg bg-white/5 border border-white/10 focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Cyber Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#05070a]/98 backdrop-blur-2xl pt-24 px-6 pb-10 flex flex-col justify-between lg:hidden animate-in fade-in duration-200">
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-cyan-500/20 text-[10px] font-mono tracking-[0.25em] uppercase text-neutral-400">
              <span className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                NAVIGATION DIRECTORY
              </span>
              <span className="text-cyan-400">v2.6.0</span>
            </div>

            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xl font-mono font-medium tracking-tight text-white hover:text-emerald-400 transition-colors flex items-center justify-between p-2 rounded hover:bg-white/5"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-xs font-mono text-cyan-400">{link.code}</span>
                    <span>{link.name}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-neutral-500" />
                </a>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-3 font-mono text-xs">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-semibold tracking-wider uppercase flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,255,157,0.3)]"
            >
              <span>VIEW RESUME (PDF)</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <div className="text-center text-[10px] text-neutral-500 tracking-wider">
              TEJAS THORAT • AURANGABAD, MAHARASHTRA, INDIA
            </div>
          </div>
        </div>
      )}
    </>
  );
};
