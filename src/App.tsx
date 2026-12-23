import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ParticleBackground } from './components/ParticleBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Achievements } from './components/Achievements';
import { About } from './components/About';
import { Expertise } from './components/Expertise';
import { Tools } from './components/Tools';
import { Experience } from './components/Experience';
import { Certifications } from './components/Certifications';
import { Research } from './components/Research';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export const App: React.FC = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#070709] text-zinc-100 font-sans antialiased selection:bg-emerald-400/20 selection:text-emerald-200 relative">
        <ParticleBackground />

        <Navbar onOpenResume={() => setIsResumeOpen(true)} />

        <main className="relative z-10">
          <Hero />
          <Achievements />
          <About />
          <Expertise />
          <Tools />
          <Experience />
          <Certifications />
          <Research />
          <Contact onOpenResume={() => setIsResumeOpen(true)} />
        </main>

        <Footer />

        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
};

export default App;
