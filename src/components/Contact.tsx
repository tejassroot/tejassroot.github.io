import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check, Mail, Phone, Send, Shield } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';
import { personalInfo } from '../data/portfolioData';

interface ContactProps {
  onOpenResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <section id="contact" className="py-24 sm:py-36 relative z-10 bg-[#05080e]/95 border-b border-cyan-500/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Cyber Dispatch Box */}
        <div className="p-8 sm:p-14 rounded-2xl bg-gradient-to-br from-[#090e18] via-[#070b12] to-[#05070a] border border-cyan-500/30 hud-bracket-tl hud-bracket-br shadow-[0_0_50px_rgba(0,0,0,0.8)] space-y-10">
          
          <div className="flex items-center justify-between text-xs font-mono text-[#00ff9d]">
            <span className="flex items-center gap-2 tracking-[0.25em] font-semibold uppercase">
              <Shield className="w-4 h-4 text-[#00ff9d]" />
              08 // TRANSMISSION DISPATCH
            </span>
            <span className="text-cyan-400 text-[10px] hidden sm:inline">PGP // DIRECT ENCRYPTED CHANNELS</span>
          </div>

          {/* Large Typography Statement */}
          <div className="space-y-4 max-w-3xl">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-sans font-light tracking-[-0.035em] text-white leading-[1.1]">
              Let's investigate <br />
              <span className="font-semibold bg-gradient-to-r from-[#00ff9d] via-cyan-300 to-white bg-clip-text text-transparent glow-text-green">
                something interesting.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 font-sans leading-relaxed">
              Available for commercial penetration testing engagements (Web, API, Network, Cloud), vulnerability assessments, red team collaboration, and security consulting.
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <a
              href={`mailto:${personalInfo.email}?subject=Cybersecurity%20Inquiry%20%E2%80%94%20Tejas%20Thorat`}
              className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.18em] uppercase font-bold text-[#05070a] bg-gradient-to-r from-[#00ff9d] to-[#00f0ff] hover:opacity-95 px-7 py-4 rounded-lg shadow-[0_0_25px_-5px_rgba(0,255,157,0.5)] transition-all group cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>DISPATCH MESSAGE</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.18em] uppercase font-semibold text-white bg-white/5 hover:bg-white/10 px-7 py-4 rounded-lg border border-white/15 hover:border-emerald-400/50 transition-all cursor-pointer group"
            >
              <span>ACCESS RESUME (PDF)</span>
              <ArrowUpRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Direct Communication Channels Matrix */}
          <div className="pt-8 border-t border-cyan-500/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 font-mono text-xs">
            
            {/* Email */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-1.5 group hover:border-cyan-500/40 transition-colors">
              <div className="text-[10px] text-slate-500 uppercase tracking-widest flex items-center justify-between">
                <span>EMAIL CHANNEL</span>
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-slate-200 group-hover:text-cyan-300 transition-colors truncate text-xs"
                >
                  {personalInfo.email}
                </a>
                <button
                  onClick={() => copyToClipboard(personalInfo.email, 'email')}
                  className="text-slate-500 hover:text-[#00ff9d] transition-colors cursor-pointer p-1"
                  title="Copy Email"
                >
                  {copiedKey === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Phone */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-1.5 group hover:border-cyan-500/40 transition-colors">
              <div className="text-[10px] text-slate-500 uppercase tracking-widest flex items-center justify-between">
                <span>DIRECT LINE</span>
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`tel:${personalInfo.phone.replace(/[^0-9+]/g, '')}`}
                  className="text-slate-200 group-hover:text-emerald-300 transition-colors text-xs"
                >
                  {personalInfo.phone}
                </a>
                <button
                  onClick={() => copyToClipboard(personalInfo.phone, 'phone')}
                  className="text-slate-500 hover:text-[#00ff9d] transition-colors cursor-pointer p-1"
                  title="Copy Phone"
                >
                  {copiedKey === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-1.5 group hover:border-cyan-500/40 transition-colors">
              <div className="text-[10px] text-slate-500 uppercase tracking-widest flex items-center justify-between">
                <span>LINKEDIN NETWORK</span>
                <LinkedinIcon className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-200 group-hover:text-cyan-300 transition-colors flex items-center justify-between text-xs"
              >
                <span className="truncate">in/tejas-thorat-542533253</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400" />
              </a>
            </div>

            {/* GitHub */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-1.5 group hover:border-cyan-500/40 transition-colors">
              <div className="text-[10px] text-slate-500 uppercase tracking-widest flex items-center justify-between">
                <span>GITHUB REPOSITORIES</span>
                <GithubIcon className="w-3.5 h-3.5 text-[#00ff9d]" />
              </div>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-200 group-hover:text-[#00ff9d] transition-colors flex items-center justify-between text-xs"
              >
                <span>github.com/tejassroot</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#00ff9d]" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
