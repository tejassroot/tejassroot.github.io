import React, { useState } from 'react';
import { methodologyData } from '../data/portfolioData';
import { CheckCircle2, FileCode } from 'lucide-react';

export const Methodology: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(3); // Default to Manual Testing

  const selectedStep = methodologyData[activeStepIndex];

  return (
    <section id="methodology" className="py-24 sm:py-32 relative z-10 border-b border-cyan-500/15 bg-[#05080f]/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 sm:mb-20">
          <div className="lg:col-span-4 space-y-2">
            <div className="text-4xl sm:text-5xl font-mono font-light text-slate-600">
              04
            </div>
            <div className="text-xs font-mono tracking-[0.25em] text-[#00ff9d] uppercase font-semibold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ff9d]"></span>
              7-STAGE VAPT LIFECYCLE
            </div>
          </div>
          <div className="lg:col-span-8 flex items-end">
            <p className="text-sm font-mono text-slate-400">
              A structured offensive methodology governed by thorough manual validation, zero false positives, and strict ethical authorization.
            </p>
          </div>
        </div>

        {/* Stepper Tabs with Connecting Line */}
        <div className="relative mb-10">
          {/* Horizontal Trace Line */}
          <div className="hidden lg:block absolute top-[26px] left-6 right-6 h-[1px] bg-cyan-500/20 z-0" />

          {/* 7 Interactive Stage Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 relative z-10">
            {methodologyData.map((step, idx) => {
              const isSelected = activeStepIndex === idx;

              return (
                <button
                  key={step.step}
                  onClick={() => setActiveStepIndex(idx)}
                  onMouseEnter={() => setActiveStepIndex(idx)}
                  className={`p-3.5 sm:p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer font-mono ${
                    isSelected
                      ? 'bg-[#0d1627] border-[#00ff9d] text-white shadow-[0_0_15px_rgba(0,255,157,0.25)]'
                      : 'bg-[#080d16]/80 border-white/10 hover:border-cyan-500/40 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-bold ${isSelected ? 'text-[#00ff9d]' : 'text-slate-500'}`}>
                      {step.step}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full transition-all ${
                        isSelected ? 'bg-[#00ff9d] shadow-[0_0_6px_#00ff9d]' : 'bg-slate-700'
                      }`}
                    />
                  </div>

                  <div className="text-xs font-sans font-semibold uppercase tracking-wider text-white line-clamp-1">
                    {step.title.split(' ')[0]}
                  </div>

                  <div className="text-[10px] font-mono text-slate-500 mt-0.5">
                    STAGE 0{idx + 1}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Detailed Breakdown Panel */}
        <div className="bg-[#080d16]/90 border border-cyan-500/20 rounded-2xl p-6 sm:p-10 font-sans hud-bracket-tl hud-bracket-br shadow-[0_4px_30px_rgba(0,0,0,0.6)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Summary & Deliverable (Cols 1-5) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-4xl sm:text-5xl font-mono font-light text-cyan-400">
                  {selectedStep.step}
                </span>
                <div>
                  <div className="text-[10px] font-mono tracking-widest text-[#00ff9d] uppercase font-semibold">
                    PHASE DIRECTIVE
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {selectedStep.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
                {selectedStep.summary}
              </p>

              <div className="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/30 flex flex-col gap-1 text-xs font-mono">
                <span className="text-cyan-400 tracking-wider uppercase text-[10px] font-semibold flex items-center gap-1.5">
                  <FileCode className="w-3.5 h-3.5" />
                  DELIVERABLE MANIFEST:
                </span>
                <span className="text-white font-medium text-xs pt-0.5">
                  {selectedStep.deliverable}
                </span>
              </div>
            </div>

            {/* Right: Technical Execution Objectives (Cols 6-12) */}
            <div className="lg:col-span-7 space-y-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-10">
              <div className="text-[11px] font-mono tracking-widest text-slate-400 uppercase font-semibold">
                EXECUTION PROCEDURES & VERIFICATION PROTOCOLS:
              </div>

              <div className="space-y-3">
                {selectedStep.details.map((detail, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-3 p-3 rounded-lg bg-slate-900/40 border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-[#00ff9d] mt-0.5 shrink-0" />
                    <span className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                      {detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
