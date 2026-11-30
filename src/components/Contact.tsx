import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check, Mail, Phone, Send } from 'lucide-react';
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
    <section id="contact" className="py-20 sm:py-28 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Bento Contact Card */}
        <div className="bento-card p-8 sm:p-14 space-y-10 border-white/[0.08] hover:border-indigo-500/30 transition-all">
          
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono font-medium">
              <span>08</span>
              <span>•</span>
              <span>Direct Connection</span>
            </div>
            <span className="text-xs font-mono text-zinc-500 hidden sm:inline">
              Available for Full-time & Consulting
            </span>
          </div>

          {/* Large Typography Statement */}
          <div className="space-y-4 max-w-3xl">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight leading-[1.1]">
              Let's investigate <br />
              <span className="text-shimmer">something interesting.</span>
            </h2>

            <p className="text-base sm:text-lg text-zinc-300 font-sans leading-relaxed font-light">
              Available for penetration testing engagements (Web, API, Network, Cloud), vulnerability assessments, red team collaboration, and proactive offensive auditing.
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={`mailto:${personalInfo.email}?subject=Cybersecurity%20Inquiry%20%E2%80%94%20Tejas%20Thorat`}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-black hover:bg-zinc-200 font-medium text-sm transition shadow-lg shadow-white/5 cursor-pointer group"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-zinc-200 border border-white/[0.1] font-medium text-sm transition cursor-pointer group"
            >
              <span>View Resume (PDF)</span>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </button>
          </div>

          {/* Direct Communication Channels Grid */}
          <div className="pt-8 border-t border-white/[0.06] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Email */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] space-y-1.5 group hover:border-indigo-500/30 transition-all">
              <div className="text-[11px] text-zinc-500 font-mono flex items-center justify-between">
                <span>EMAIL ADDRESS</span>
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-zinc-200 group-hover:text-white transition-colors truncate text-xs font-mono"
                >
                  {personalInfo.email}
                </a>
                <button
                  onClick={() => copyToClipboard(personalInfo.email, 'email')}
                  className="text-zinc-500 hover:text-white transition-colors cursor-pointer p-1"
                  title="Copy Email"
                >
                  {copiedKey === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Phone */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] space-y-1.5 group hover:border-indigo-500/30 transition-all">
              <div className="text-[11px] text-zinc-500 font-mono flex items-center justify-between">
                <span>DIRECT LINE</span>
                <Phone className="w-3.5 h-3.5 text-sky-400" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="text-zinc-200 group-hover:text-white transition-colors truncate text-xs font-mono"
                >
                  {personalInfo.phone}
                </a>
                <button
                  onClick={() => copyToClipboard(personalInfo.phone, 'phone')}
                  className="text-zinc-500 hover:text-white transition-colors cursor-pointer p-1"
                  title="Copy Phone"
                >
                  {copiedKey === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] space-y-1.5 group hover:border-indigo-500/30 transition-all">
              <div className="text-[11px] text-zinc-500 font-mono flex items-center justify-between">
                <span>LINKEDIN</span>
                <LinkedinIcon className="w-3.5 h-3.5 text-indigo-400" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-200 group-hover:text-white transition-colors truncate text-xs font-mono flex items-center gap-1"
                >
                  <span>in/tejas-thorat</span>
                  <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                </a>
              </div>
            </div>

            {/* GitHub */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] space-y-1.5 group hover:border-indigo-500/30 transition-all">
              <div className="text-[11px] text-zinc-500 font-mono flex items-center justify-between">
                <span>GITHUB</span>
                <GithubIcon className="w-3.5 h-3.5 text-zinc-300" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-200 group-hover:text-white transition-colors truncate text-xs font-mono flex items-center gap-1"
                >
                  <span>github.com/tejassroot</span>
                  <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
