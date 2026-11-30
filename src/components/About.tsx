import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Shield, Key, Network, Cloud, Terminal, CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  const focusAreas = [
    { 
      title: 'Web Application Security', 
      desc: 'Broken Access Control (BAC), IDOR, authentication bypasses, state tampering, and OWASP Top 10 vulnerabilities.',
      icon: Shield,
      tag: 'OWASP Top 10',
      accent: 'text-indigo-400',
    },
    { 
      title: 'API Security & Business Logic', 
      desc: 'REST & GraphQL authorization flaws, BOLA, mass assignment, and complex multi-step state workflow bypasses.',
      icon: Key,
      tag: 'BOLA & IDOR',
      accent: 'text-sky-400',
    },
    { 
      title: 'Enterprise Network & Protocol', 
      desc: 'Perimeter port auditing, Wireshark deep packet analysis, protocol vulnerabilities, and wireless assessments.',
      icon: Network,
      tag: 'PCAP / Protocol',
      accent: 'text-violet-400',
    },
    { 
      title: 'Active Directory & Multi-Cloud', 
      desc: 'Privilege escalation paths, Kerberos abuse, Azure/AWS configuration reviews, and offensive red team emulation.',
      icon: Cloud,
      tag: 'CRTA / Cloud',
      accent: 'text-amber-400',
    },
    { 
      title: 'Attack Surface Mapping', 
      desc: 'Automated asset correlation, hidden endpoint extraction, JS bundle reverse engineering, and credential hunting.',
      icon: Terminal,
      tag: 'Recon Pipeline',
      accent: 'text-emerald-400',
    },
    { 
      title: 'CVSS & Remediation Engineering', 
      desc: 'Reproducible non-destructive PoCs, CVSS risk ratings, and developer-focused code remediation guidance.',
      icon: CheckCircle2,
      tag: 'Zero FP Guarantee',
      accent: 'text-rose-400',
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-28 relative z-10 border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono font-medium">
              <span>01</span>
              <span>•</span>
              <span>Engineering Philosophy</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Auditing trust boundaries beyond automated scanners.
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md font-sans">
            Rigorous manual penetration testing focused on business logic, privilege boundaries, and production-ready remediation.
          </p>
        </div>

        {/* Bento Grid: Bio Card + Focus Areas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          
          {/* Left Column (Cols 1-5): Bio & Standards Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bento-card p-6 sm:p-7 space-y-5 border-white/[0.08]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Operating Standard
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-mono">
                  Manual First
                </span>
              </div>
              <p className="text-base sm:text-lg text-zinc-200 leading-relaxed font-light">
                {personalInfo.about}
              </p>
              
              <div className="pt-4 border-t border-white/[0.06] space-y-2.5">
                <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                  Guiding Principles
                </div>
                {[
                  { title: 'Zero False-Positive Standard', desc: 'Every vulnerability is manually reproduced with curl or standalone script.' },
                  { title: 'Non-Destructive Proof of Concept', desc: 'Safe testing parameters that preserve data integrity and system availability.' },
                  { title: 'Developer-First Remediation', desc: 'Precise code patches and configuration directives that engineering teams can ship.' },
                ].map((principle, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] space-y-0.5">
                    <div className="text-xs font-semibold text-white font-display">
                      {principle.title}
                    </div>
                    <div className="text-[11px] text-zinc-400 leading-normal">
                      {principle.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (Cols 6-12): 6 Focus Area Bento Tiles */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {focusAreas.map((area, idx) => {
              const Icon = area.icon;
              return (
                <div 
                  key={idx} 
                  className="bento-card p-5 space-y-3 flex flex-col justify-between hover:border-indigo-500/30 transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                      <Icon className={`w-4 h-4 ${area.accent}`} />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-zinc-400">
                      {area.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-white group-hover:text-indigo-200 transition-colors font-display">
                      {area.title}
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed mt-1 font-sans">
                      {area.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
