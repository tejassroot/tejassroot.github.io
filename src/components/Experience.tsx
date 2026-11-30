import React from 'react';
import { experienceData } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, Award } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 sm:py-32 relative z-10 border-b border-cyan-500/15 bg-[#05080e]/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 sm:mb-20">
          <div className="lg:col-span-4 space-y-2">
            <div className="text-4xl sm:text-5xl font-mono font-light text-slate-600">
              02
            </div>
            <div className="text-xs font-mono tracking-[0.25em] text-[#00ff9d] uppercase font-semibold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ff9d]"></span>
              OPERATIONAL TRACK RECORD
            </div>
          </div>
          <div className="lg:col-span-8 flex items-end">
            <p className="text-sm font-mono text-slate-400">
              Client VAPT engagements, authorized bug bounty assessments, and coordinated vulnerability disclosure.
            </p>
          </div>
        </div>

        {/* Cyber Mission Cards Timeline */}
        <div className="space-y-12 sm:space-y-16 relative">
          {/* Subtle vertical trace line */}
          <div className="hidden lg:block absolute left-[260px] top-6 bottom-6 w-[1px] bg-gradient-to-b from-[#00ff9d]/30 via-cyan-500/20 to-transparent" />

          {experienceData.map((exp, idx) => {
            const isInternship = exp.type === 'Internship';

            return (
              <div
                key={idx}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
              >
                {/* Col 1-3: Timeline Telemetry on Left */}
                <div className="lg:col-span-3 space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-900 border border-cyan-500/30 text-cyan-400 font-mono text-xs font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{exp.period.toUpperCase()}</span>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>{exp.location}</span>
                  </div>

                  <div className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                    ENGAGEMENT 0{idx + 1} // {exp.type.toUpperCase()}
                  </div>
                </div>

                {/* Col 4-12: High-Tech Mission Card */}
                <div className="lg:col-span-9 p-6 sm:p-8 rounded-xl bg-[#090e18]/90 border border-white/10 hover:border-emerald-500/40 transition-all duration-300 hud-bracket-tl hud-bracket-br shadow-[0_4px_30px_rgba(0,0,0,0.6)] space-y-6 group">
                  
                  {/* Card Header: Role & Organization */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-white/5">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold font-sans text-white group-hover:text-emerald-300 transition-colors">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 font-mono text-xs sm:text-sm text-cyan-400 font-medium mt-1">
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>{exp.company}</span>
                      </div>
                    </div>

                    {isInternship && (
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs self-start sm:self-auto">
                        <Award className="w-3.5 h-3.5 text-amber-400" />
                        <span>Intern of the Month (June 2026)</span>
                      </div>
                    )}
                  </div>

                  {/* Bullet Achievements */}
                  <ul className="space-y-3 text-sm text-slate-300 font-sans leading-relaxed">
                    {exp.achievements.map((ach, aIdx) => (
                      <li key={aIdx} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00ff9d] mt-2 shrink-0 shadow-[0_0_6px_#00ff9d]"></span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack Chips */}
                  <div className="pt-4 border-t border-white/5 flex flex-wrap gap-2 text-xs font-mono">
                    {exp.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 rounded bg-slate-900/80 border border-slate-700/80 text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
