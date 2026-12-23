import React from 'react';
import { Briefcase, Calendar, MapPin, Award } from 'lucide-react';
import { experienceData } from '../data/portfolioData';
import { Reveal, SpotlightCard } from './motion/MotionPrimitives';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-20 sm:py-28 relative z-10 border-b border-white/[0.07] bg-[#0a0a0d]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-2">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                05 / Work History
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-[-0.025em]">
                Professional Experience
              </h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
              Commercial VAPT execution, vulnerability validation, and remediation verification.
            </p>
          </div>
        </Reveal>

        <div className="space-y-6">
          {experienceData.map((exp, idx) => (
            <Reveal key={idx}>
              <SpotlightCard>
                <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                  {/* Left Dossier Column */}
                  <div className="lg:col-span-4 space-y-4 lg:border-r lg:border-white/[0.08] lg:pr-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-300">
                      <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{exp.period}</span>
                    </div>

                    <div>
                      <h3 className="text-2xl font-display font-bold text-white tracking-tight">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-zinc-300 mt-1.5 font-medium">
                        <Briefcase className="w-4 h-4 text-zinc-400" />
                        <span>{exp.company}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 mt-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {exp.recognition && (
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-400/10 border border-emerald-400/25 text-emerald-300 text-xs font-mono">
                        <Award className="w-3.5 h-3.5 shrink-0" />
                        <span>Intern of the Month — June 2026</span>
                      </div>
                    )}
                  </div>

                  {/* Right Responsibilities Column */}
                  <div className="lg:col-span-8 space-y-4">
                    <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                      Engagement Responsibilities
                    </div>
                    <ul className="space-y-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
                      {exp.responsibilities.map((item, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-3.5">
                          <span className="font-mono text-xs text-emerald-400 mt-1 shrink-0">
                            0{rIdx + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};
