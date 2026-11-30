import React, { useState } from 'react';
import { methodologyData } from '../data/portfolioData';
import { CheckCircle2, FileCode } from 'lucide-react';

export const Methodology: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(3); // Default to Manual Testing

  const selectedStep = methodologyData[activeStepIndex];

  return (
    <section id="methodology" className="py-20 sm:py-28 relative z-10 border-b border-white/[0.06] bg-[#07090e]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono font-medium">
              <span>04</span>
              <span>•</span>
              <span>VAPT Process</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              7-Stage offensive security lifecycle.
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md font-sans">
            A structured penetration testing methodology governed by manual validation, reproducible PoCs, and zero false positives.
          </p>
        </div>

        {/* Stepper Grid Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 mb-8">
          {methodologyData.map((step, idx) => {
            const isSelected = activeStepIndex === idx;

            return (
              <button
                key={step.step}
                onClick={() => setActiveStepIndex(idx)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer font-sans ${
                  isSelected
                    ? 'bg-indigo-500/15 border-indigo-500/40 text-white shadow-sm'
                    : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.05] text-zinc-400 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-mono font-bold ${isSelected ? 'text-indigo-400' : 'text-zinc-500'}`}>
                    {step.step}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full transition-all ${
                      isSelected ? 'bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.6)]' : 'bg-zinc-700'
                    }`}
                  />
                </div>

                <div className="text-xs font-semibold text-white truncate font-display">
                  {step.title.split(' ')[0]}
                </div>

                <div className="text-[10px] font-mono text-zinc-500 mt-0.5">
                  Phase 0{idx + 1}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Bento Card */}
        <div className="bento-card p-6 sm:p-9 hover:border-indigo-500/30 transition-all">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Summary & Deliverable (Cols 1-5) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-4xl sm:text-5xl font-display font-bold text-indigo-400">
                  {selectedStep.step}
                </span>
                <div>
                  <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                    Phase Directive
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
                    {selectedStep.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed font-sans font-light">
                {selectedStep.summary}
              </p>

              {/* Deliverable Callout */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono text-indigo-400">
                  <FileCode className="w-3.5 h-3.5" />
                  <span>Phase Deliverable:</span>
                </div>
                <div className="text-xs text-zinc-300 font-sans font-medium">
                  {selectedStep.deliverable}
                </div>
              </div>
            </div>

            {/* Right: Key Actions & Tooling (Cols 6-12) */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-3">
                  Key Verification Details
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedStep.details.map((detail, aIdx) => (
                    <div
                      key={aIdx}
                      className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] flex items-start gap-2.5 text-xs text-zinc-300 font-sans"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tools & Frameworks */}
              <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-zinc-500">
                <span>Standard: OWASP WSTG & PTES</span>
                <span className="text-indigo-400">Phase {selectedStep.step} / 07</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
