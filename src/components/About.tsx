import React from 'react';
import { MapPin, Briefcase, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { Reveal } from './motion/MotionPrimitives';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 relative z-10 border-b border-white/[0.07] bg-[#070709]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Column: Editorial Bio + Location & Availability */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                02 / About Me
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-[-0.025em] leading-[1.08]">
                Manual precision over automated noise.
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
              <p>{personalInfo.aboutSummary}</p>
              <p className="text-zinc-400">{personalInfo.intro}</p>
            </div>

            <div className="pt-6 border-t border-white/[0.08] space-y-3.5 text-xs">
              <div className="flex items-center justify-between gap-4 py-2 border-b border-white/[0.05]">
                <span className="inline-flex items-center gap-2 font-mono text-zinc-500 uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                  Location
                </span>
                <span className="text-zinc-200 font-medium text-right">
                  {personalInfo.location}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 py-2 border-b border-white/[0.05]">
                <span className="inline-flex items-center gap-2 font-mono text-zinc-500 uppercase tracking-wider">
                  <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
                  Availability
                </span>
                <span className="text-emerald-400 font-medium text-right">
                  {personalInfo.availability}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Editorial 01-07 Disciplines Index (Hairline Ledger) */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="atelier-card overflow-hidden">
              <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between text-xs font-mono text-zinc-500">
                <span>OPERATIONAL DISCIPLINES</span>
                <span>07 AREAS</span>
              </div>

              <div className="divide-y divide-white/[0.06]">
                {personalInfo.aboutPillars.map((pillar, idx) => (
                  <div
                    key={pillar}
                    className="px-6 py-4.5 flex items-center justify-between gap-4 hover:bg-white/[0.025] transition-colors group"
                  >
                    <div className="flex items-center gap-5">
                      <span className="font-mono text-xs text-zinc-500 group-hover:text-emerald-400 transition-colors">
                        0{idx + 1}
                      </span>
                      <span className="text-sm sm:text-base font-medium text-zinc-200 group-hover:text-white transition-colors">
                        {pillar}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-emerald-400 transition-colors shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};
