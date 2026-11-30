import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Shield, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-14 border-t border-cyan-500/15 bg-[#04060a] font-mono text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 pb-8 border-b border-white/5">
          
          {/* Identity & Subtitle */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-white font-bold tracking-widest uppercase text-sm">
              <span className="w-2 h-2 rounded-full bg-[#00ff9d] animate-pulse"></span>
              <span>{personalInfo.name}</span>
            </div>
            <div className="text-[11px] text-slate-400 leading-relaxed font-sans">
              Penetration Tester • Bug Hunter • Security Researcher
            </div>
            <div className="text-[10px] text-cyan-400">
              AURANGABAD, MAHARASHTRA, INDIA
            </div>
          </div>

          {/* Social Links & Back to top */}
          <div className="flex flex-wrap items-center gap-6 text-[11px] uppercase tracking-wider text-slate-400">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00ff9d] transition-colors"
            >
              GITHUB
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors"
            >
              LINKEDIN
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="hover:text-white transition-colors"
            >
              EMAIL
            </a>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-900 border border-slate-700 hover:border-cyan-500 text-slate-300 hover:text-white transition-all cursor-pointer ml-auto sm:ml-0"
              title="Return to Top"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Bottom copyright & location */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[10px] tracking-widest uppercase text-slate-500">
          <div>
            © 2026 TEJAS THORAT. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-2 text-emerald-400/80">
            <Shield className="w-3 h-3" />
            <span>AUTHENTICATED OFFENSIVE SECURITY RECONNAISSANCE</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
