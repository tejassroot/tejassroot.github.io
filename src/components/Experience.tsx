import React from 'react';
import { experienceData } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, Award } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 sm:py-28 relative z-10 border-b border-white/[0.06] bg-[#07090e]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-300 text-xs font-mono font-medium">
              <span>02</span>
              <span>•</span>
              <span>Career Trajectory</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Operational track record & security audits.
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md font-sans">
            Client penetration testing engagements, commercial web/network VAPT, and coordinated bug bounty discoveries.
          </p>
        </div>

        {/* Bento Timeline Grid */}
        <div className="space-y-6">
          {experienceData.map((exp, idx) => {
            const isInternship = exp.type === 'Internship';

            return (
              <div
                key={idx}
                className="bento-card p-6 sm:p-8 space-y-6 hover:border-indigo-500/30 transition-all"
              >
                {/* Header row: Role, Company, Period, Award */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/[0.06]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                        {exp.role}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08] text-xs font-mono text-zinc-300">
                        {exp.type}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-indigo-400 mt-1.5">
                      <span className="flex items-center gap-1.5 text-zinc-300 font-sans font-medium">
                        <Briefcase className="w-3.5 h-3.5 text-indigo-400" />
                        {exp.company}
                      </span>
                      <span className="text-zinc-600">•</span>
                      <span className="flex items-center gap-1 text-zinc-400">
                        <MapPin className="w-3 h-3 text-zinc-500" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 self-start md:self-center">
                    {isInternship && (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono">
                        <Award className="w-3.5 h-3.5 text-amber-400" />
                        <span>Intern of the Month (June 2026)</span>
                      </div>
                    )}
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.06] text-zinc-400 text-xs font-mono">
                      <Calendar className="w-3 h-3 text-zinc-500" />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>

                {/* Achievements List */}
                <ul className="space-y-3 text-sm text-zinc-300 font-sans leading-relaxed">
                  {exp.achievements.map((ach, aIdx) => (
                    <li key={aIdx} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0"></span>
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>

                {/* Skills Pills */}
                <div className="pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                  {exp.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs font-mono text-zinc-400 hover:text-white hover:border-indigo-500/40 transition"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
