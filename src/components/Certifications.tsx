import React from 'react';
import { certificationsData, honorsData, educationData } from '../data/portfolioData';
import { Award, Trophy, GraduationCap, CheckCircle2, Clock } from 'lucide-react';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 sm:py-32 relative z-10 border-b border-cyan-500/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 sm:mb-20">
          <div className="lg:col-span-4 space-y-2">
            <div className="text-4xl sm:text-5xl font-mono font-light text-slate-600">
              07
            </div>
            <div className="text-xs font-mono tracking-[0.25em] text-[#00ff9d] uppercase font-semibold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ff9d]"></span>
              CREDENTIALS & ACADEMICS
            </div>
          </div>
          <div className="lg:col-span-8 flex items-end">
            <p className="text-sm font-mono text-slate-400">
              Verified offensive certifications, active red team studies, cybersecurity honors, and formal digital forensics education.
            </p>
          </div>
        </div>

        {/* 12-Column Grid: Certifications (Cols 1-7) & Education/Honors (Cols 8-12) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          
          {/* Left: Certifications Timeline (Cols 1-7) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center justify-between pb-3 border-b border-cyan-500/20 text-xs font-mono">
              <span className="text-[#00ff9d] tracking-widest uppercase font-semibold">
                OFFENSIVE CERTIFICATIONS
              </span>
              <span className="text-cyan-400 text-[10px]">VERIFIED CREDENTIALS</span>
            </div>

            {/* In Progress Group */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                <Clock className="w-3.5 h-3.5 animate-spin" />
                <span className="tracking-widest uppercase font-semibold">ACTIVE STUDIES // IN PROGRESS</span>
              </div>

              <div className="space-y-3">
                {certificationsData.filter(c => c.status === 'In Progress').map((cert, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-[#090e18]/90 border border-cyan-500/40 space-y-2.5 hud-bracket-tl shadow-[0_0_20px_rgba(0,240,255,0.1)] group"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-base sm:text-lg font-bold font-sans text-white group-hover:text-cyan-300 transition-colors">
                        {cert.title}
                      </h4>
                      <span className="text-[10px] font-mono text-cyan-300 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/40 uppercase tracking-wider font-semibold">
                        {cert.badgeCode}
                      </span>
                    </div>
                    <div className="text-xs font-mono text-cyan-400/90 font-medium">
                      {cert.issuer} • {cert.date}
                    </div>
                    <p className="text-xs text-slate-300 font-sans leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Completed Group */}
            <div className="space-y-4 pt-4 border-t border-white/5">
              <div className="flex items-center gap-2 text-xs font-mono text-[#00ff9d]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span className="tracking-widest uppercase font-semibold">COMPLETED OFFENSIVE CREDENTIALS</span>
              </div>

              <div className="space-y-3">
                {certificationsData.filter(c => c.status === 'Completed').map((cert, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-[#080d16]/80 border border-white/10 hover:border-[#00ff9d]/40 transition-all duration-300 space-y-2 group hover:shadow-[0_0_20px_rgba(0,255,157,0.1)]"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-base font-bold font-sans text-white group-hover:text-[#00ff9d] transition-colors">
                        {cert.title}
                      </h4>
                      <span className="text-[10px] font-mono text-[#00ff9d] bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30 uppercase tracking-wider font-semibold">
                        {cert.date}
                      </span>
                    </div>
                    <div className="text-xs font-mono text-slate-400">
                      {cert.issuer}
                    </div>
                    <p className="text-xs text-slate-300 font-sans leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right: Honors & Education (Cols 8-12) */}
          <div className="lg:col-span-5 space-y-10">
            
            {/* Honors Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-cyan-500/20 text-xs font-mono">
                <span className="text-[#00ff9d] tracking-widest uppercase font-semibold flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5 text-amber-400" />
                  HONORS & AWARDS
                </span>
                <span className="text-amber-400 text-[10px]">CHAMPION // RECOGNITION</span>
              </div>

              <div className="space-y-4">
                {honorsData.map((honor, idx) => {
                  const isCTF = honor.category?.includes('CTF');
                  const isMSRC = honor.title.includes('MSRC');

                  return (
                    <div
                      key={idx}
                      className={`p-5 rounded-xl border transition-all duration-300 space-y-2.5 hud-bracket-tl ${
                        isCTF
                          ? 'bg-gradient-to-br from-amber-950/30 via-slate-900 to-[#080d16] border-amber-500/40 shadow-[0_0_20px_rgba(251,191,36,0.15)]'
                          : isMSRC
                          ? 'bg-gradient-to-br from-cyan-950/30 via-slate-900 to-[#080d16] border-cyan-500/40 shadow-[0_0_20px_rgba(0,240,255,0.12)]'
                          : 'bg-[#080d16]/90 border-white/10 hover:border-[#00ff9d]/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-mono tracking-widest uppercase font-semibold ${isCTF ? 'text-amber-400' : isMSRC ? 'text-cyan-400' : 'text-[#00ff9d]'}`}>
                          {honor.category} // {honor.date.toUpperCase()}
                        </span>
                        {isCTF && <Trophy className="w-4 h-4 text-amber-400" />}
                        {isMSRC && <Award className="w-4 h-4 text-cyan-400" />}
                      </div>

                      <h4 className="text-lg font-bold font-sans text-white tracking-tight">
                        {honor.title}
                      </h4>

                      <div className="text-xs font-mono text-slate-300 font-medium">
                        {honor.organization}
                      </div>

                      <p className="text-xs text-slate-300 font-sans leading-relaxed">
                        {honor.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Education Timeline */}
            <div className="space-y-4 pt-4 border-t border-white/5">
              <div className="flex items-center justify-between pb-3 border-b border-cyan-500/20 text-xs font-mono">
                <span className="text-[#00ff9d] tracking-widest uppercase font-semibold flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
                  FORMAL ACADEMICS
                </span>
                <span className="text-slate-500 text-[10px]">DEGREE & SPECIALIZATION</span>
              </div>

              <div className="space-y-5">
                {educationData.map((edu, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-1.5">
                    <div className="text-[11px] font-mono text-cyan-400 font-semibold">
                      {edu.period.toUpperCase()}
                    </div>
                    <h4 className="text-base font-bold font-sans text-white">
                      {edu.degree}
                    </h4>
                    <div className="text-xs font-mono text-slate-400">
                      {edu.institution}
                    </div>
                    <div className="text-[11px] font-mono text-slate-500">
                      {edu.location}
                    </div>
                    {edu.details && (
                      <p className="text-xs text-slate-300 font-sans pt-1 leading-relaxed">
                        {edu.details}
                      </p>
                    )}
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
