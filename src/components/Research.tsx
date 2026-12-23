import React from 'react';
import { ArrowUpRight, ShieldAlert, FileCheck2 } from 'lucide-react';
import { researchData } from '../data/portfolioData';
import type { ResearchItem } from '../types';
import { Reveal, SpotlightCard } from './motion/MotionPrimitives';

interface ResearchCardProps {
  item: ResearchItem;
}

export const ResearchCard: React.FC<ResearchCardProps> = ({ item }) => {
  return (
    <SpotlightCard
      className={`h-full ${item.isPlaceholder ? 'border-dashed border-white/15' : ''}`}
    >
      <article className="p-6 sm:p-7 h-full flex flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-emerald-400">
              {item.isPlaceholder ? (
                <FileCheck2 className="w-3.5 h-3.5" />
              ) : (
                <ShieldAlert className="w-3.5 h-3.5" />
              )}
              <span>{item.status}</span>
            </span>
            <span className="text-[11px] font-mono text-zinc-500">
              {item.affectedTechnology}
            </span>
          </div>

          <div className="space-y-1">
            <h3 className="text-xl font-display font-bold text-white">
              {item.title}
            </h3>
            <p className="text-xs font-mono text-zinc-400">{item.category}</p>
          </div>

          <div className="space-y-3 pt-3 border-t border-white/[0.08] text-xs leading-relaxed">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 block mb-1">
                Technical Overview
              </span>
              <p className="text-zinc-300">{item.technicalOverview}</p>
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 block mb-1">
                Impact
              </span>
              <p className="text-zinc-300">{item.impact}</p>
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 block mb-1">
                Remediation
              </span>
              <p className="text-zinc-300">{item.remediation}</p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono">
          <span className="text-zinc-500">Coordinated Disclosure</span>
          {item.referenceUrl ? (
            <a
              href={item.referenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white hover:text-emerald-400 transition-colors"
            >
              <span>{item.referenceLabel || 'External Reference'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          ) : (
            <span className="text-emerald-400">Verified Credit</span>
          )}
        </div>
      </article>
    </SpotlightCard>
  );
};

export const Research: React.FC = () => {
  return (
    <section
      id="research"
      className="py-20 sm:py-28 relative z-10 border-b border-white/[0.07] bg-[#0a0a0d]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-2">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                07 / Security Research
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-[-0.025em]">
                Advisories &amp; Disclosures
              </h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
              Verified security advisories, vendor acknowledgments, and an expandable archive for upcoming technical write-ups.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {researchData.map((item, idx) => (
            <Reveal key={item.id} delay={0.06 * idx}>
              <ResearchCard item={item} />
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};
