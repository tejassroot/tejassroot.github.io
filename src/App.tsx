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
    <div className="min-h-screen bg-[#05070a] text-[#f1f5f9] font-sans antialiased selection:bg-[#00ff9d]/25 selection:text-[#00ff9d] relative">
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xl p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl space-y-3">
            <div className="flex items-center justify-between font-mono text-xs text-slate-400">
              <span className="text-[#00ff9d] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00ff9d] animate-pulse"></span>
                ACTIVE TERMINAL SESSION // KALI LINUX SEC-BOX
              </span>
              <button
                onClick={() => setIsTerminalOpen(false)}
                className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 border border-slate-700 hover:border-red-500/50 hover:text-red-400 text-slate-300 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>CLOSE [ESC]</span>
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
