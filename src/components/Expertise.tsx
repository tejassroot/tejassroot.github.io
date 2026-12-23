import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Globe, Code2, Cloud, Radar, Check, ChevronRight } from 'lucide-react';
import { expertiseData } from '../data/portfolioData';
import { Reveal } from './motion/MotionPrimitives';

const iconMap = {
  Globe,
  Code2,
  Cloud,
  Radar,
};

export const Expertise: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(expertiseData[0].id);
  const prefersReduced = useReducedMotion();

  const activeCategory = expertiseData.find((c) => c.id === selectedId) || expertiseData[0];
  const ActiveIcon = iconMap[activeCategory.iconName];

  return (
    <section
      id="expertise"
      className="py-20 sm:py-28 relative z-10 border-b border-white/[0.07] bg-[#0a0a0d]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-2">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                03 / Core Expertise
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-[-0.025em]">
                Attack Surface Coverage
              </h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
              Select a domain to inspect manual assessment methodologies and tested vulnerability classes.
            </p>
          </div>
        </Reveal>

        {/* Interactive Split-Pane Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

          {/* Left Selector List */}
          <div
            role="tablist"
            aria-label="Core Expertise Domains"
            className="lg:col-span-5 flex flex-col gap-2.5"
          >
            {expertiseData.map((category, idx) => {
              const Icon = iconMap[category.iconName];
              const isSelected = category.id === selectedId;

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(category.id)}
                  className={`relative w-full text-left p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-[#131318] border-white/20 text-white'
                      : 'bg-[#0c0c10] border-white/[0.06] text-zinc-400 hover:text-zinc-200 hover:border-white/15'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="expertise-active-bar"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-0 top-4 bottom-4 w-[3px] rounded-r-full bg-emerald-400"
                    />
                  )}

                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className={`p-2.5 rounded-xl border shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-emerald-400/10 border-emerald-400/30 text-emerald-400'
                          : 'bg-white/[0.03] border-white/[0.07] text-zinc-400'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
                        0{idx + 1} / Domain
                      </div>
                      <div className="text-sm sm:text-base font-display font-bold truncate">
                        {category.title}
                      </div>
                    </div>
                  </div>

                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected ? 'text-emerald-400 translate-x-0.5' : 'text-zinc-600'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Animated Detail Pane */}
          <div className="lg:col-span-7 atelier-card p-7 sm:p-9 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-6 h-full flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
                    <div className="flex items-center gap-3.5">
                      <div className="p-3 rounded-xl bg-emerald-400/10 border border-emerald-400/25 text-emerald-400">
                        <ActiveIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[11px] text-emerald-400 uppercase tracking-wider">
                          Testing Scope
                        </span>
                        <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                          {activeCategory.title}
                        </h3>
                      </div>
                    </div>
                    <span className="hidden sm:inline-block font-mono text-xs text-zinc-500">
                      {activeCategory.items.length} vectors
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {activeCategory.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {activeCategory.items.map((item) => (
                      <div
                        key={item}
                        className="p-3.5 rounded-xl bg-black/40 border border-white/[0.07] flex items-center gap-3 text-xs sm:text-sm text-zinc-200 font-medium"
                      >
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-white/[0.07] flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span>Manual Verification &amp; PoC Validation</span>
                  <span className="text-zinc-300">OWASP Aligned</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
