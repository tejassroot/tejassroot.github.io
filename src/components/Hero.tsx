import React, { Suspense, lazy } from 'react';
import { ArrowRight, Download, Mail, Shield } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';
import { MagneticWrapper, Reveal, TypingText } from './motion/MotionPrimitives';
import { personalInfo } from '../data/portfolioData';

const CyberGlobe3D = lazy(() =>
  import('./CyberGlobe3D').then((m) => ({ default: m.CyberGlobe3D }))
);

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative pt-32 sm:pt-40 pb-20 sm:pb-28 overflow-hidden bg-[#070709] border-b border-white/[0.07]"
    >
      {/* Subtle Architectural Grid + Restrained Overhead Radial Light */}
      <div className="absolute inset-0 atelier-grid mask-radial-fade pointer-events-none -z-10" />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[960px] h-[420px] bg-gradient-to-b from-white/[0.05] via-emerald-500/[0.03] to-transparent blur-3xl pointer-events-none -z-10"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">

          {/* Left Column: Monumental Editorial Typography */}
          <div className="lg:col-span-7 space-y-7 text-left">
            <Reveal>
              <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="font-mono font-semibold text-white tracking-wider">
                  {personalInfo.name}
                </span>
                <span className="text-zinc-600">/</span>
                <span className="font-mono text-zinc-400 text-[11px] tracking-wider">
                  {personalInfo.role}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="text-5xl sm:text-6xl lg:text-[4.5rem] font-display font-bold tracking-[-0.035em] leading-[0.98] text-white">
                {personalInfo.headlineTop}
                <br />
                <span className="text-titanium">
                  {personalInfo.headlineBottom}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-[#0d0d11] border border-white/[0.08] font-mono text-xs text-zinc-400">
                <span className="text-emerald-400">$</span>
                <TypingText phrases={personalInfo.typingRoles} className="text-zinc-200 font-medium" />
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed font-normal">
                {personalInfo.intro}
              </p>
            </Reveal>

            {/* Primary CTA Cluster */}
            <Reveal delay={0.18}>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <MagneticWrapper>
                  <a
                    href="#research"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-sm transition shadow-[0_0_30px_-8px_rgba(255,255,255,0.45)] group cursor-pointer"
                  >
                    <span>View My Research</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </MagneticWrapper>

                <MagneticWrapper>
                  <a
                    href={personalInfo.resumeUrl}
                    download="Tejas_Thorat_Resume.pdf"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#111115] hover:bg-[#18181d] text-zinc-100 border border-white/12 hover:border-white/25 font-medium text-sm transition cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-emerald-400" />
                    <span>Download Resume</span>
                  </a>
                </MagneticWrapper>
              </div>
            </Reveal>

            {/* Clean Social Links */}
            <Reveal delay={0.22}>
              <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center gap-5 text-xs font-mono text-zinc-400">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <span className="text-zinc-700">•</span>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>

                <span className="text-zinc-700">•</span>

                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-emerald-400" />
                  <span>Email</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Interactive 3D Telemetry Globe */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <Suspense
                fallback={
                  <div className="w-full aspect-square max-w-[460px] mx-auto rounded-full border border-white/10 bg-[#0d0d11] flex items-center justify-center">
                    <Shield className="w-10 h-10 text-zinc-600 animate-pulse" />
                  </div>
                }
              >
                <CyberGlobe3D />
              </Suspense>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};
