import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Shield, Key, Network, Cloud, Terminal, CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  const focusAreas = [
    { 
      title: 'Web Application Security', 
      desc: 'Broken Access Control (BAC), IDOR, authentication bypasses, state tampering, and OWASP Top 10 vectors.',
      icon: Shield,
      tag: 'OWASP TOP 10'
    },
    { 
      title: 'API Security & Logic Testing', 
      desc: 'REST & GraphQL authorization bypasses, BOLA, schema introspection, and complex multi-step logic flaws.',
      icon: Key,
      tag: 'BOLA / IDOR'
    },
    { 
      title: 'Enterprise Network Testing', 
      desc: 'Perimeter auditing, Wireshark deep packet analysis, protocol vulnerabilities, and wireless assessments.',
      icon: Network,
      tag: 'PCAP / NETSEC'
    },
    { 
      title: 'Multi-Cloud & Active Directory', 
      desc: 'AWS & Azure security reviews, Active Directory attacks, privilege escalation, and red teaming methodologies.',
      icon: Cloud,
      tag: 'MCRTA / CRTA'
    },
    { 
      title: 'Attack Surface Mapping', 
      desc: 'Automated asset correlation, hidden endpoint extraction, JavaScript source map mining, and token hunting.',
      icon: Terminal,
      tag: 'RECON PIPELINE'
    },
    { 
      title: 'CVSS & Remediation Engineering', 
      desc: 'Reproducible non-destructive PoCs, CVSS risk ratings, and developer-focused code remediation guidance.',
      icon: CheckCircle2,
      tag: 'ZERO FP STANDARD'
    },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 relative z-10 border-b border-cyan-500/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 sm:mb-20">
          <div className="lg:col-span-4 space-y-2">
            <div className="text-4xl sm:text-5xl font-mono font-light text-slate-600">
              01
            </div>
            <div className="text-xs font-mono tracking-[0.25em] text-[#00ff9d] uppercase font-semibold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ff9d]"></span>
              OFFENSIVE METHODOLOGY & FOCUS
            </div>
          </div>
          <div className="lg:col-span-8 flex items-end">
            <p className="text-sm font-mono text-slate-400">
              Manual verification discipline, adversary mindset simulation, and developer-first remediation engineering.
            </p>
          </div>
        </div>

        {/* Narrative & Focus Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column (Cols 1-5): Executive Statement & Operating Directives */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-6 rounded-xl bg-[#090e18]/80 border border-cyan-500/20 hud-bracket-tl shadow-lg space-y-4">
              <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-semibold flex items-center justify-between">
                <span>OPERATING PHILOSOPHY</span>
                <span className="text-emerald-400">STATUS: ACTIVE</span>
              </div>
              <p className="text-base sm:text-lg text-slate-200 font-sans font-light leading-relaxed">
                {personalInfo.about}
              </p>
            </div>

            {/* Core Standards */}
            <div className="space-y-3 font-mono text-xs">
              <div className="text-[10px] tracking-widest text-slate-500 uppercase font-semibold">
                AUDITING STANDARDS:
              </div>
              {[
                { title: 'Zero False-Positive Standard', desc: 'Every vulnerability is manually reproduced with curl/script.' },
                { title: 'Non-Destructive Proof of Concept', desc: 'Zero data disruption, zero Denial of Service, safe boundaries.' },
                { title: 'Code-Level Remediation', desc: 'Fix guidance written in the language & framework developers use.' },
              ].map((std, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-slate-900/50 border border-white/5 flex items-start gap-3">
                  <span className="text-emerald-400 font-bold">0{idx + 1}</span>
                  <div>
                    <div className="text-white font-semibold">{std.title}</div>
                    <div className="text-slate-400 text-[11px] font-sans">{std.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (Cols 6-12): Focus Domain Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {focusAreas.map((area, idx) => {
              const Icon = area.icon;
              return (
                <div 
                  key={idx}
                  className="p-5 rounded-xl bg-[#090d16]/70 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 group space-y-3 hover:shadow-[0_0_20px_rgba(0,240,255,0.1)]"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded-lg bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:border-[#00ff9d] group-hover:text-[#00ff9d] transition-all">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[9px] font-mono tracking-wider text-slate-500 bg-slate-800/60 px-2 py-0.5 rounded border border-slate-700/60">
                      {area.tag}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-white font-sans group-hover:text-cyan-300 transition-colors">
                      {area.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-sans leading-relaxed">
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
