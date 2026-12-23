import React from 'react';
import { ShieldCheck, FileWarning, Trophy, Award } from 'lucide-react';
import { achievementsData } from '../data/portfolioData';
import { CountUpNumber, Reveal, SpotlightCard } from './motion/MotionPrimitives';

const iconMap = {
  ShieldCheck,
  FileWarning,
  Trophy,
  Award,
};

export const Achievements: React.FC = () => {
  const featured = achievementsData.find((a) => a.featured);
  const secondary = achievementsData.filter((a) => !a.featured);

  return (
    <section
      id="achievements"
      className="py-20 sm:py-28 relative z-10 border-b border-white/[0.07] bg-[#0a0a0d]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-2">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                01 / Recognition
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-[-0.025em]">
                Verified Impact
              </h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
              Industry acknowledgments from responsible vulnerability disclosures, competitive CTFs, and security assessments.
            </p>
          </div>
        </Reveal>

        {/* Asymmetric 12-Col Bento: Microsoft MSRC Flagship (Left 6) + 3 Stacked Telemetry Rows (Right 6) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">

          {featured && (
            <Reveal className="lg:col-span-6">
              <SpotlightCard
                className="h-full border-emerald-400/25"
                accentColor="rgba(52, 211, 153, 0.14)"
              >
                <div className="p-7 sm:p-10 h-full flex flex-col justify-between gap-8 relative">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/25 text-emerald-300 text-[11px] font-mono font-medium">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{featured.badge}</span>
                    </span>
                    <span className="font-mono text-xs text-zinc-500">MSRC</span>
                  </div>

                  <div className="space-y-3">
                    <div className="font-display text-6xl sm:text-7xl font-bold tracking-tight text-white/90 leading-none">
                      2026
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight pt-2">
                      {featured.title}
                    </h3>
                    <div className="text-base font-medium text-emerald-400">
                      {featured.highlight}
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed max-w-md">
                      {featured.subtitle}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono text-zinc-400">
                    <span>Coordinated Vulnerability Disclosure</span>
                    <span className="text-emerald-400">Verified</span>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          )}

          {/* Right Column: 3 Compact Horizontal Recognition Cards */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            {secondary.map((item, idx) => {
              const Icon = iconMap[item.iconName];
              return (
                <Reveal key={item.id} delay={0.05 * (idx + 1)} className="flex-1">
                  <SpotlightCard className="h-full">
                    <div className="p-5 sm:p-6 h-full flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 shrink-0 mt-0.5">
                          <Icon className="w-5 h-5 text-emerald-400" />
                        </div>
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base sm:text-lg font-display font-bold text-white">
                              {item.title}
                            </h3>
                          </div>
                          <div className="text-xs sm:text-sm font-mono text-emerald-400 font-medium">
                            {item.counterTarget ? (
                              <>
                                {item.highlight} •{' '}
                                <CountUpNumber
                                  target={item.counterTarget}
                                  suffix={item.counterSuffix}
                                />
                              </>
                            ) : (
                              item.highlight
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed pt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>

                      <span className="hidden sm:inline-block shrink-0 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.08] font-mono text-[10px] text-zinc-400">
                        {item.badge}
                      </span>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};
