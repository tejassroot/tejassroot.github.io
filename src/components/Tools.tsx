import React from 'react';
import { Bug, Terminal, Radar, Zap, Database, Cpu, Shield } from 'lucide-react';
import { toolsData } from '../data/portfolioData';
import { Reveal, SpotlightCard } from './motion/MotionPrimitives';

const iconMap = {
  Bug,
  Terminal,
  Radar,
  Zap,
  Database,
  Cpu,
  Shield,
};

export const Tools: React.FC = () => {
  return (
    <section
      id="tools"
      className="py-20 sm:py-28 relative z-10 border-b border-white/[0.07] bg-[#070709]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-2">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                04 / Arsenal
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-[-0.025em]">
                Tools &amp; Technologies
              </h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
              Primary offensive security platforms and utilities used for manual inspection, enumeration, and verification.
            </p>
          </div>
        </Reveal>

        {/* Symmetric 4-Column Grid (Burp Suite spans 2 cols on desktop -> 8 cells = 2 full rows) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {toolsData.map((tool, idx) => {
            const Icon = iconMap[tool.iconName];
            const isPrimary = idx === 0;

            return (
              <Reveal
                key={tool.name}
                delay={0.04 * idx}
                className={isPrimary ? 'sm:col-span-2' : ''}
              >
                <SpotlightCard className="h-full">
                  <div className="p-6 h-full flex flex-col justify-between gap-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 group-hover:border-emerald-400/40 transition-colors">
                        <Icon className="w-5 h-5 text-emerald-400" />
                      </div>
                      <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-zinc-400">
                        {tool.category}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-lg font-display font-bold text-white">
                        {tool.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                        {tool.purpose}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};
