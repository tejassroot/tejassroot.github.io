import React from 'react';
import { personalInfo } from '../data/portfolioData';

export const About: React.FC = () => {
  const focusAreas = [
    { title: 'Web Security', desc: 'Broken Access Control (BAC), IDOR, authentication flaws, and OWASP Top 10 vectors.' },
    { title: 'API Security', desc: 'REST & GraphQL authorization bypasses, BOLA, schema introspection, and logic flaws.' },
    { title: 'Network Security', desc: 'Internal/external perimeter audits, Wireshark packet analysis, and enterprise infrastructure reviews.' },
    { title: 'Cloud & Active Directory', desc: 'AWS and Azure security assessments, Active Directory attacks, and red teaming methodologies.' },
    { title: 'Attack Surface Mapping', desc: 'Subdomain discovery, port probing, hidden endpoint mining, and secret extraction.' },
    { title: 'Business Logic & CVSS', desc: 'Deep human-led state-machine analysis, parameter manipulation, and reproducible CVSS reporting.' },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 relative z-10 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Editorial Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Number & Section Eyebrow (Cols 1-4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="text-4xl sm:text-5xl font-mono font-light text-neutral-500">
              01
            </div>
            <div className="text-xs font-mono tracking-[0.25em] text-emerald-400 uppercase font-semibold">
              ABOUT
            </div>
            <p className="text-xs font-mono text-neutral-400 max-w-xs leading-relaxed">
              Offensive methodology, manual verification discipline, and actionable remediation engineering.
            </p>
          </div>

          {/* Right Column: Professional Summary & Focus Areas (Cols 5-12) */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Main Narrative Paragraph */}
            <div className="space-y-6">
              <p className="text-xl sm:text-2xl text-neutral-200 font-sans font-light leading-[1.6] tracking-[-0.015em]">
                {personalInfo.about}
              </p>
            </div>

            {/* Thin Divider */}
            <div className="w-full h-[1px] bg-white/10" />

            {/* FOCUS Sub-section */}
            <div className="space-y-6">
              <div className="text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase font-semibold">
                FOCUS
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {focusAreas.map((area, idx) => (
                  <div key={idx} className="space-y-1 border-l border-white/10 pl-4">
                    <div className="text-sm font-semibold text-white font-sans">
                      {area.title}
                    </div>
                    <div className="text-xs text-neutral-400 font-sans leading-relaxed">
                      {area.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
