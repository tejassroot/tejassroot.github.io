import React from 'react';
import { ShieldCheck, Award } from 'lucide-react';
import { hallOfFameData } from '../data/portfolioData';

export const ResearchHoF: React.FC = () => {
  const researchDomains = [
    { num: '01', title: 'Web Application Security', detail: 'Complex Broken Access Control (BAC), authentication bypasses, and business logic flaws.' },
    { num: '02', title: 'API Security Testing', detail: 'REST/GraphQL authorization drift, BOLA/IDOR, schema introspection, and logic bypasses.' },
    { num: '03', title: 'Reconnaissance & Asset Mining', detail: 'High-throughput attack-surface discovery, JavaScript AST extraction, and secret correlation.' },
    { num: '04', title: 'Business Logic & CVSS', detail: 'State corruption, parameter manipulation, transaction race conditions, and clear remediation.' },
  ];

  return (
    <section id="research" className="py-20 sm:py-28 relative z-10 border-b border-white/[0.06] bg-[#07090e]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-mono font-medium">
              <span>06</span>
              <span>•</span>
              <span>Vulnerability Research</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Responsible disclosure & Hall of Fame.
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md font-sans">
            Independent vulnerability research archive, coordinated disclosure track record, and enterprise Hall of Fame recognitions.
          </p>
        </div>

        {/* Bento Research Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          
          {/* Left Column (Cols 1-7): MSRC Spotlight Card */}
          <div className="lg:col-span-7 bento-card p-6 sm:p-8 space-y-6 flex flex-col justify-between hover:border-indigo-500/40 transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono">
                  <Award className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Enterprise Recognition</span>
                </span>
                <span className="text-xs font-mono text-zinc-500">2026</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white leading-snug">
                Microsoft Security Response Center (MSRC) Researcher Acknowledgment
              </h3>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-sans font-light">
                Publicly recognized by Microsoft for responsible vulnerability disclosure. Successfully discovered, safely validated, and reported security defects in accordance with coordinated vulnerability disclosure standards.
              </p>
            </div>

            <div className="pt-4 border-t border-white/[0.06] grid grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                <div className="text-xl sm:text-2xl font-display font-bold text-white">10+</div>
                <div className="text-[11px] text-zinc-400">Validated Reports</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                <div className="text-xl sm:text-2xl font-display font-bold text-sky-400">Med & High</div>
                <div className="text-[11px] text-zinc-400">CVSS Severities</div>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                <div className="text-xl sm:text-2xl font-display font-bold text-emerald-400">100%</div>
                <div className="text-[11px] text-zinc-400">Safe Disclosure</div>
              </div>
            </div>
          </div>

          {/* Right Column (Cols 8-12): Research Vectors Bento */}
          <div className="lg:col-span-5 space-y-3">
            <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
              Primary Research Vectors
            </div>

            {researchDomains.map((item) => (
              <div
                key={item.num}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-indigo-500/30 transition-all flex items-start gap-3.5 group"
              >
                <span className="text-xs font-mono text-indigo-400 font-bold mt-0.5">
                  {item.num}
                </span>
                <div className="space-y-0.5">
                  <div className="text-sm font-semibold text-white group-hover:text-indigo-200 transition-colors font-display">
                    {item.title}
                  </div>
                  <div className="text-xs text-zinc-400 font-sans">
                    {item.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Hall of Fame Company Tiles */}
        <div className="pt-8 border-t border-white/[0.06] space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
            <span className="uppercase tracking-wider">Enterprise Security Portals</span>
            <span>HackerOne & Bugcrowd VDPs</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {hallOfFameData.map((company, idx) => (
              <div
                key={idx}
                className="bento-card p-5 space-y-3 hover:border-indigo-500/30 transition-all flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span className="text-base font-semibold text-white font-display">
                      {company.name}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.05] text-zinc-400">
                    {company.type}
                  </span>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed font-sans font-light">
                  {company.description}
                </p>

                <div className="pt-2 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-mono text-zinc-400">
                  <span className="text-indigo-300">{company.category}</span>
                  <span>{company.domain}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
