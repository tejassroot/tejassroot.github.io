import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Shield, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-white/[0.06] bg-[#07090e] text-xs text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-white/[0.06]">
          
          {/* Identity & Subtitle */}
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-semibold font-display text-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>{personalInfo.name}</span>
            </div>
            <div className="text-xs text-zinc-400">
              Penetration Tester • Bug Hunter • Security Researcher
            </div>
          </div>

          {/* Social Links & Back to top */}
          <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-400">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="hover:text-white transition-colors"
            >
              Email
            </a>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] text-zinc-300 hover:text-white transition cursor-pointer ml-auto sm:ml-0"
              title="Return to Top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-zinc-500 font-mono">
          <div>
            © 2026 Tejas Thorat. All rights reserved.
          </div>
          <div className="flex items-center gap-1.5 text-zinc-400">
            <Shield className="w-3.5 h-3.5 text-indigo-400" />
            <span>Ethical Security & Authorized Research</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
