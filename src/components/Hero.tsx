import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Terminal, Radar, Shield, Award } from 'lucide-react';
import { AttackSurfaceVisualizer } from './AttackSurfaceVisualizer';
import { TerminalWidget } from './TerminalWidget';

interface HeroProps {
  onOpenResume: () => void;
  onOpenTerminal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [activeHeroTab, setActiveHeroTab] = useState<'surface' | 'terminal'>('surface');

  return (
    <section id="hero" className="relative pt-32 sm:pt-40 pb-20 sm:pb-32 overflow-hidden">
      {/* Ambient Top Glow Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[450px] bg-[radial-gradient(ellipse_at_center,rgba(0,255,157,0.12),rgba(0,240,255,0.06),transparent_70%)] pointer-events-none blur-3xl -z-10" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* 12-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column (Cols 1-7): High-Impact Typography & CTAs */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Cyber HUD Eyebrow Badge */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#0a121d] border border-cyan-500/30 text-cyan-400 font-mono text-xs shadow-[0_0_15px_rgba(0,240,255,0.15)]">
              <span className="w-2 h-2 rounded-full bg-[#00ff9d] animate-ping"></span>
              <span className="font-semibold tracking-wider text-[11px] text-white">
                OFFENSIVE SECURITY & VAPT RESEARCHER
              </span>
              <span className="text-neutral-500">|</span>
              <span className="text-emerald-400 text-[10px] tracking-widest hidden sm:inline">
                CRTA • MCRTA • C3SA
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-light tracking-[-0.035em] text-white leading-[1.08]">
              Finding the critical vulnerabilities <br className="hidden sm:inline" />
              that <span className="font-semibold bg-gradient-to-r from-[#00ff9d] via-[#38bdf8] to-white bg-clip-text text-transparent glow-text-green">automated scanners miss.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 max-w-xl font-sans leading-[1.7] font-normal">
              Penetration Tester specializing in deep manual security assessments across <strong>Web Applications</strong>, <strong>APIs</strong>, <strong>Enterprise Networks</strong>, and <strong>Multi-Cloud</strong> environments with actionable, developer-ready remediation.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-5 pt-2">
              <a
                href="#experience"
                className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.18em] uppercase font-bold text-[#05070a] bg-gradient-to-r from-[#00ff9d] to-[#00f0ff] hover:opacity-95 px-6 py-3.5 rounded-lg shadow-[0_0_25px_-5px_rgba(0,255,157,0.5)] transition-all group cursor-pointer"
              >
                <span>VIEW ENGAGEMENTS</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.18em] uppercase font-semibold text-white bg-white/5 hover:bg-white/10 px-6 py-3.5 rounded-lg border border-white/15 hover:border-emerald-400/50 transition-all cursor-pointer group"
              >
                <span>GET RESUME (PDF)</span>
                <ArrowUpRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>

            {/* Status Telemetry Strip */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4 font-mono text-[11px] text-neutral-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00ff9d]"></span>
                <span className="text-slate-300">Open to Opportunities</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-slate-300">MSRC Mentions 2026</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-slate-300">1st Place CTF Winner</span>
              </div>
            </div>

          </div>

          {/* Right Column (Cols 8-12): Interactive Cyber Workbench */}
          <div className="lg:col-span-5 relative space-y-3">
            
            {/* Workbench Tab Switcher */}
            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#0a0f18] border border-cyan-500/20 text-xs font-mono">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveHeroTab('surface')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded text-[11px] tracking-wider transition-all cursor-pointer ${
                    activeHeroTab === 'surface'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-semibold'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <Radar className="w-3 h-3 text-emerald-400" />
                  <span>SURFACE RADAR</span>
                </button>

                <button
                  onClick={() => setActiveHeroTab('terminal')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded text-[11px] tracking-wider transition-all cursor-pointer ${
                    activeHeroTab === 'terminal'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <Terminal className="w-3 h-3 text-cyan-400" />
                  <span>CLI WORKBENCH</span>
                </button>
              </div>

              <span className="text-[10px] text-neutral-500 tracking-widest hidden sm:inline">
                LIVE HUD
              </span>
            </div>

            {/* Active Widget View */}
            <div className="transition-all duration-300">
              {activeHeroTab === 'surface' ? (
                <AttackSurfaceVisualizer />
              ) : (
                <TerminalWidget />
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
