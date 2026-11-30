import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Terminal, Shield, Award, CheckCircle2, Globe } from 'lucide-react';
import { AttackSurfaceVisualizer } from './AttackSurfaceVisualizer';
import { TerminalWidget } from './TerminalWidget';

interface HeroProps {
  onOpenResume: () => void;
  onOpenTerminal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onOpenTerminal }) => {
  const [activeTab, setActiveTab] = useState<'visualizer' | 'cli'>('visualizer');

  return (
    <section id="hero" className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden">
      {/* Background Aurora Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-gradient-to-b from-indigo-500/15 via-purple-500/5 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-28 right-10 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: Editorial Typography + Interactive Bento Visualizer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Editorial & Impact */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-xs text-zinc-300 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-medium text-zinc-200">
                Available for Security Engagements
              </span>
              <span className="text-zinc-600">•</span>
              <span className="text-zinc-400 font-mono text-[11px]">
                Pune, IN / Remote
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-[1.1]">
              Securing digital architectures with{' '}
              <span className="text-shimmer">precision offensive research.</span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-zinc-300 max-w-xl leading-relaxed">
              Penetration Tester specializing in deep manual security assessments across <strong>Web Applications</strong>, <strong>REST/GraphQL APIs</strong>, and <strong>Enterprise Networks</strong> with reproducible PoCs and developer-ready remediation.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black hover:bg-zinc-200 font-medium text-sm transition shadow-lg shadow-white/5 group cursor-pointer"
              >
                <span>Initiate Engagement</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-zinc-200 border border-white/[0.1] font-medium text-sm transition cursor-pointer group"
              >
                <span>View Resume</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </button>

              {onOpenTerminal && (
                <button
                  onClick={onOpenTerminal}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 border border-indigo-500/20 font-mono text-xs transition cursor-pointer"
                  title="Open Command Line Interface"
                >
                  <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                  <span>&gt;_ CLI</span>
                </button>
              )}
            </div>

            {/* Key Trust Signals Bento Chips */}
            <div className="pt-6 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-mono">
                  <Award className="w-3.5 h-3.5" />
                  <span>MSRC Contributor</span>
                </div>
                <p className="text-xs text-zinc-400">Recognized by Microsoft</p>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-sky-400 font-mono">
                  <Shield className="w-3.5 h-3.5" />
                  <span>1st Place Winner</span>
                </div>
                <p className="text-xs text-zinc-400">National CTF Champion</p>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] space-y-1 col-span-2 sm:col-span-1">
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Zero False Positives</span>
                </div>
                <p className="text-xs text-zinc-400">Verified Exploitation</p>
              </div>
            </div>

          </div>

          {/* Right Column: Modern Bento Visualizer Card */}
          <div className="lg:col-span-5 relative">
            <div className="bento-card p-4 sm:p-5 space-y-4">
              
              {/* Card Header & Tab Switcher */}
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                  </div>
                  <span className="text-xs font-mono text-zinc-400 pl-2">
                    sec-workbench.live
                  </span>
                </div>

                <div className="flex items-center gap-1 bg-white/[0.05] p-0.5 rounded-lg border border-white/[0.05] text-[11px] font-mono">
                  <button
                    onClick={() => setActiveTab('visualizer')}
                    className={`px-2.5 py-1 rounded-md transition ${
                      activeTab === 'visualizer'
                        ? 'bg-white/10 text-white font-medium shadow-sm'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Target Radar
                  </button>
                  <button
                    onClick={() => setActiveTab('cli')}
                    className={`px-2.5 py-1 rounded-md transition ${
                      activeTab === 'cli'
                        ? 'bg-white/10 text-white font-medium shadow-sm'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    CLI Probe
                  </button>
                </div>
              </div>

              {/* Dynamic Content */}
              {activeTab === 'visualizer' ? (
                <AttackSurfaceVisualizer />
              ) : (
                <div className="h-[400px] overflow-y-auto">
                  <TerminalWidget />
                </div>
              )}

              {/* Card Footer Telemetry */}
              <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-zinc-500 border-t border-white/[0.05]">
                <span className="flex items-center gap-1.5">
                  <Globe className="w-3 h-3 text-indigo-400" />
                  <span>Target Scope: Staging / Authorized</span>
                </span>
                <span className="text-emerald-400">
                  Mode: Non-Destructive PoC
                </span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
