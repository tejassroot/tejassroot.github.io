import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { hallOfFameData } from '../data/portfolioData';

export const ResearchHoF: React.FC = () => {
  const researchDomains = [
    { num: '01', title: 'Web Application Security', detail: 'Complex Broken Access Control (BAC), authentication bypasses, and business logic flaws.' },
    { num: '02', title: 'API Security Testing', detail: 'REST/GraphQL authorization drift, BOLA/IDOR, schema introspection, and logic bypasses.' },
    { num: '03', title: 'Reconnaissance & Asset Mining', detail: 'High-throughput attack-surface discovery, JavaScript AST extraction, and secret correlation.' },
    { num: '04', title: 'Business Logic & CVSS', detail: 'State corruption, parameter manipulation, transaction race conditions, and clear remediation.' },
  ];

  return (
    <section id="research" className="py-24 sm:py-32 relative z-10 border-b border-cyan-500/15 bg-[#05080e]/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 sm:mb-20">
          <div className="lg:col-span-4 space-y-2">
            <div className="text-4xl sm:text-5xl font-mono font-light text-slate-600">
              06
            </div>
            <div className="text-xs font-mono tracking-[0.25em] text-[#00ff9d] uppercase font-semibold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ff9d]"></span>
              SECURITY RESEARCH & HALL OF FAME
            </div>
          </div>
          <div className="lg:col-span-8 flex items-end">
            <p className="text-sm font-mono text-slate-400">
              Independent vulnerability research archive, coordinated disclosure track record, and enterprise Hall of Fame recognitions.
            </p>
          </div>
        </div>

        {/* Large Statement & Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-16">
          
          {/* Left: Headline & Metrics */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-light tracking-[-0.03em] text-white leading-[1.15]">
              Manual testing. <br />
              Measured impact. <br />
              <span className="font-semibold bg-gradient-to-r from-[#00ff9d] to-cyan-400 bg-clip-text text-transparent glow-text-green">
                Responsible disclosure.
              </span>
            </h3>

            <p className="text-base text-slate-300 font-sans leading-relaxed max-w-lg">
              Active security researcher on <strong>HackerOne</strong> and <strong>Bugcrowd</strong>. Specialized in identifying high-impact logic flaws, access control failures, and API vulnerabilities under strict coordinated disclosure rules.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-mono">
              <div className="p-3 rounded-xl bg-slate-900 border border-white/5 space-y-0.5">
                <div className="text-2xl font-light text-white font-mono text-[#00ff9d]">10+</div>
                <div className="text-[10px] tracking-wider uppercase text-slate-400">Validated Findings</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-white/5 space-y-0.5">
                <div className="text-2xl font-light text-white font-mono text-cyan-400">MED & HIGH</div>
                <div className="text-[10px] tracking-wider uppercase text-slate-400">CVSS Severities</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-white/5 space-y-0.5">
                <div className="text-2xl font-light text-emerald-400 font-mono">100%</div>
                <div className="text-[10px] tracking-wider uppercase text-slate-400">Safe Disclosure</div>
              </div>
            </div>
          </div>

          {/* Right: Research Domain Directory */}
          <div className="lg:col-span-6 space-y-3">
            <div className="text-[11px] font-mono tracking-widest text-slate-400 uppercase font-semibold mb-3 flex items-center justify-between">
              <span>ACTIVE RESEARCH VECTORS:</span>
              <span className="text-cyan-400 text-[10px]">HACKERONE // BUGCROWD</span>
            </div>

            {researchDomains.map((item) => (
              <div
                key={item.num}
                className="p-4 rounded-xl bg-[#090d16]/80 border border-white/10 hover:border-cyan-500/30 transition-all flex items-start gap-4 group"
              >
                <span className="text-xs font-mono text-[#00ff9d] font-bold mt-0.5 group-hover:scale-110 transition-transform">
                  {item.num}
                </span>
                <div className="space-y-0.5">
                  <div className="text-sm font-semibold text-white font-sans group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-400 font-sans">
                    {item.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* HALL OF FAME: Refined Cyber Recognition Cards */}
        <div className="pt-12 border-t border-cyan-500/15 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="text-xs font-mono tracking-[0.25em] text-[#00ff9d] uppercase font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#00ff9d]" />
              <span>COORDINATED DISCLOSURE & HALL OF FAME DIRECTORY</span>
            </div>
            <span className="text-[11px] font-mono text-cyan-400">
              VERIFIED ENTERPRISE ACKNOWLEDGMENTS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {hallOfFameData.map((company, idx) => {
              const isMicrosoft = company.name.toLowerCase().includes('microsoft');

              return (
                <div
                  key={idx}
                  className={`p-5 rounded-xl transition-all duration-300 space-y-3 group border hud-bracket-tl ${
                    isMicrosoft
                      ? 'bg-gradient-to-br from-cyan-950/40 via-slate-900 to-[#080d16] border-cyan-400/50 shadow-[0_0_25px_rgba(0,240,255,0.15)]'
                      : 'bg-[#080d16]/90 border-white/10 hover:border-[#00ff9d]/40 hover:shadow-[0_0_20px_rgba(0,255,157,0.1)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-base font-bold font-sans tracking-wide uppercase ${isMicrosoft ? 'text-cyan-300' : 'text-white group-hover:text-[#00ff9d]'} transition-colors`}>
                      {company.name}
                    </span>
                    <ShieldCheck className={`w-4 h-4 ${isMicrosoft ? 'text-cyan-400' : 'text-[#00ff9d]'}`} />
                  </div>

                  <div className="text-[11px] font-mono text-slate-400">
                    {company.domain}
                  </div>

                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {company.description}
                  </p>

                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono">
                    <span className="text-slate-400">{company.category}</span>
                    <span className={`px-2 py-0.5 rounded font-semibold ${isMicrosoft ? 'text-cyan-300 bg-cyan-950/80 border border-cyan-500/40' : 'text-slate-400 bg-slate-900'}`}>
                      {company.type}
                    </span>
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
