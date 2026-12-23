import React from 'react';
import { Award, GraduationCap, CheckCircle2, Clock } from 'lucide-react';
import { certificationsData, educationData } from '../data/portfolioData';
import { Reveal, SpotlightCard } from './motion/MotionPrimitives';

export const Certifications: React.FC = () => {
  return (
    <section
      id="certifications"
      className="py-20 sm:py-28 relative z-10 border-b border-white/[0.07] bg-[#070709]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-2">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                06 / Credentials &amp; Academics
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-[-0.025em]">
                Certifications &amp; Education
              </h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
              Verified offensive security credentials paired with formal computer science and digital forensics training.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left: Clean Ledger Table for 5 Certifications */}
          <Reveal className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-wider">
              <Award className="w-4 h-4 text-emerald-400" />
              <span>Certifications ({certificationsData.length})</span>
            </div>

            <div className="atelier-card overflow-hidden">
              <div className="divide-y divide-white/[0.07]">
                {certificationsData.map((cert) => (
                  <div
                    key={cert.title}
                    className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <h3 className="text-sm sm:text-base font-display font-bold text-white">
                          {cert.title}
                        </h3>
                      </div>
                      <p className="text-xs font-mono text-zinc-400 pl-6.5">
                        {cert.issuer}
                      </p>
                    </div>

                    <span className="self-start sm:self-center ml-6.5 sm:ml-0 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.08] font-mono text-[10px] text-zinc-300 shrink-0">
                      {cert.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right: 2 Education Spotlight Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 uppercase tracking-wider">
              <GraduationCap className="w-4 h-4 text-emerald-400" />
              <span>Education ({educationData.length})</span>
            </div>

            <div className="space-y-4">
              {educationData.map((edu, idx) => {
                const isInProgress = edu.status.toLowerCase().includes('progress');
                return (
                  <Reveal key={edu.degree} delay={0.06 * idx}>
                    <SpotlightCard>
                      <div className="p-6 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-zinc-500 uppercase tracking-wider">
                            {isInProgress ? 'Postgraduate Diploma' : 'Bachelor Degree'}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono border ${
                              isInProgress
                                ? 'bg-emerald-400/10 border-emerald-400/30 text-emerald-300'
                                : 'bg-white/[0.04] border-white/10 text-zinc-300'
                            }`}
                          >
                            {isInProgress ? (
                              <Clock className="w-3 h-3" />
                            ) : (
                              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                            )}
                            <span>{edu.status}</span>
                          </span>
                        </div>

                        <h3 className="text-lg font-display font-bold text-white">
                          {edu.degree}
                        </h3>

                        <div className="text-xs font-mono text-zinc-300">
                          {edu.institution}
                        </div>

                        <p className="text-xs text-zinc-400 leading-relaxed">
                          {edu.details}
                        </p>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
