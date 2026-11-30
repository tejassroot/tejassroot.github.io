import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBar } from './components/StatsBar';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Methodology } from './components/Methodology';
import { Skills } from './components/Skills';
import { ResearchHoF } from './components/ResearchHoF';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { TerminalWidget } from './components/TerminalWidget';
import { X } from 'lucide-react';

export const App: React.FC = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#07090e] text-[#f1f5f9] font-sans antialiased selection:bg-indigo-500/30 selection:text-indigo-200 relative">
      {/* Aurora Ambient Spotlights */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] bg-gradient-to-b from-indigo-500/12 via-purple-500/5 to-transparent blur-3xl opacity-75" />
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-sky-500/8 rounded-full blur-3xl" />
        <div className="absolute top-2/3 -right-40 w-96 h-96 bg-indigo-500/8 rounded-full blur-3xl" />
      </div>
      {/* Cyber Command Navigation */}
      <Navbar 
        onOpenResume={() => setIsResumeOpen(true)} 
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

      {/* Main Content */}
      <main>
        {/* Obsidian Stealth Hero with Dual-Mode Workbench */}
        <Hero 
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenTerminal={() => setIsTerminalOpen(true)}
        />

        {/* Telemetry Metrics Bar */}
        <StatsBar />

        {/* 01 / Offensive Methodology & Focus */}
        <About />

        {/* 02 / Operational Track Record & Missions */}
        <Experience />

        {/* 03 / Custom Tooling & Projects */}
        <Projects />

        {/* 04 / 7-Stage VAPT Lifecycle */}
        <Methodology />

        {/* 05 / Technical Skills Index */}
        <Skills />

        {/* 06 / Security Research & Hall of Fame */}
        <ResearchHoF />

        {/* 07 / Credentials, CTF Honors & Academics */}
        <Certifications />

        {/* 08 / Transmission Dispatch */}
        <Contact onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      {/* Cyber Status Footer */}
      <Footer />

      {/* Print-Ready Editorial Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* Standalone Interactive Terminal Modal */}
      {isTerminalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl space-y-3">
            <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
              <span className="text-indigo-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Active Terminal Session • Kali Sec-Box</span>
              </span>
              <button
                onClick={() => setIsTerminalOpen(false)}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.1] hover:bg-white/[0.1] hover:text-white text-zinc-300 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Close [Esc]</span>
              </button>
            </div>
            <TerminalWidget />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
